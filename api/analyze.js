const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const REQUEST_TIMEOUT_MS = 10000;
const GEMINI_MODEL = 'gemini-2.5-flash';

const rateLimitStore = globalThis.__analyzeRateLimitStore || new Map();
globalThis.__analyzeRateLimitStore = rateLimitStore;

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { windowStart: now, count: 1 });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function parseBody(req) {
  if (!req.body) return null;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  if (typeof req.body === 'object') {
    return req.body;
  }
  return null;
}

function validatePayload(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'El cuerpo de la solicitud debe ser un JSON válido.' };
  }

  const { toolId, toolName, inputs, results } = body;

  if (typeof toolId !== 'string' || !toolId.trim()) {
    return { valid: false, error: 'Falta el identificador de la herramienta (toolId).' };
  }

  if (!inputs || typeof inputs !== 'object' || Array.isArray(inputs)) {
    return { valid: false, error: 'El campo inputs es obligatorio.' };
  }

  if (!results || typeof results !== 'object' || Array.isArray(results)) {
    return { valid: false, error: 'El campo results es obligatorio.' };
  }

  return {
    valid: true,
    data: {
      toolId: toolId.trim().slice(0, 80),
      toolName: typeof toolName === 'string' ? toolName.trim().slice(0, 120) : toolId.trim(),
      inputs,
      results,
    },
  };
}

function extractStrictJson(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    return null;
  }

  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido. Usa POST.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({
      error: 'Has alcanzado el límite de 10 análisis por hora. Intenta más tarde.',
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: 'Falta configurar GEMINI_API_KEY en el entorno del servidor.',
    });
  }

  const parsedBody = parseBody(req);
  const validation = validatePayload(parsedBody);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  const { toolId, toolName, inputs, results } = validation.data;

  const prompt = [
    'Actúa como asesor financiero para PYMES y comercios en Colombia.',
    'Analiza el resultado de la calculadora y responde ÚNICAMENTE con un objeto JSON válido (sin markdown ni texto extra).',
    'Esquema requerido:',
    '{',
    '  "summary": "resumen ejecutivo breve en español (máx. 2 oraciones)",',
    '  "diagnosis": "diagnostico claro del estado actual",',
    '  "risks": ["riesgo 1", "riesgo 2"],',
    '  "actions": ["accion concreta 1", "accion concreta 2", "accion concreta 3"],',
    '  "cta": "sugerencia breve para agendar diagnóstico con Andrés Mena"',
    '}',
    `Herramienta: ${toolName} (${toolId})`,
    `Entradas: ${JSON.stringify(inputs)}`,
    `Resultados: ${JSON.stringify(results)}`,
  ].join('\n');

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const endpoint = `[https://generativelanguage.googleapis.com/v1beta/models/$](https://generativelanguage.googleapis.com/v1beta/models/$){GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.3,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      return res.status(502).json({
        error: 'Error al consultar Gemini.',
        status: response.status,
        details: errorText.slice(0, 300),
      });
    }

    const data = await response.json();
    const rawText =
      data?.candidates?.[0]?.content?.parts
        ?.map((part) => (typeof part?.text === 'string' ? part.text : ''))
        .join('') || '';

    const analysis = extractStrictJson(rawText);
    if (!analysis || typeof analysis !== 'object') {
      return res.status(502).json({
        error: 'La respuesta de Gemini no cumplió con el formato JSON esperado.',
      });
    }

    return res.status(200).json({
      toolId,
      analysis,
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      return res.status(504).json({
        error: 'El análisis con IA superó el tiempo límite de 10 segundos.',
      });
    }

    return res.status(500).json({
      error: 'Error interno al procesar el análisis con IA.',
      details: err?.message || 'Unknown error',
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
