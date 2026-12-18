const DEFAULT_WHATSAPP_PHONE = '573000000000'; // Reemplaza por tu número real en Colombia

export function buildWhatsAppUrl(message, phone = DEFAULT_WHATSAPP_PHONE) {
  const cleanPhone = String(phone).replace(/\D/g, '');
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

export function getDiagnosticWhatsAppUrl(phone) {
  const message =
    'Hola Andrés, vi tu portafolio y quiero agendar un diagnóstico rápido para mi negocio.';
  return buildWhatsAppUrl(message, phone);
}

export function buildContactWhatsAppUrl({ name, email, projectType, message }, phone) {
  const text = [
    'Hola Andrés, te escribo desde tu portafolio:',
    `• Nombre: ${name.trim()}`,
    `• Correo: ${email.trim()}`,
    `• Tipo de proyecto: ${projectType.trim()}`,
    `• Resumen: ${message.trim()}`,
  ].join('\n');

  return buildWhatsAppUrl(text, phone);
}
