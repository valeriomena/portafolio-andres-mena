import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Calculator, Landmark, Receipt } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionTitle } from '../components/SectionTitle';
import { Reveal } from '../components/Reveal';
import { ToolCard } from '../components/ToolCard';
import { ToolInput } from '../components/ToolInput';
import { ToolResult } from '../components/ToolResult';
import { toolsContent } from '../data/content';

const STORAGE_KEY = 'portafolio_andres_mena_tools_v1';

const DEFAULT_PRICE = {
  fixedCosts: '4500000',
  variableUnitCost: '35000',
  volume: '250',
  targetMarginPct: '30',
};

const DEFAULT_WORKING_CAPITAL = {
  monthlySales: '25000000',
  fixedCosts: '5000000',
  variablePct: '45',
  inventoryDays: '30',
  receivableDays: '30',
  payableDays: '30',
  currentCash: '',
};

const DEFAULT_AVG_TICKET = {
  totalSales: '18000000',
  transactions: '300',
  variablePerTx: '',
  targetMarginPct: '30',
};

const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

function formatCOP(value) {
  if (!Number.isFinite(value)) return '—';
  return copFormatter.format(Math.round(value));
}

function parsePositive(raw) {
  if (raw === '' || raw === null || raw === undefined) return null;
  const num = Number(raw);
  if (!Number.isFinite(num) || num <= 0) return null;
  return num;
}

function parseNonNegative(raw) {
  if (raw === '' || raw === null || raw === undefined) return null;
  const num = Number(raw);
  if (!Number.isFinite(num) || num < 0) return null;
  return num;
}

function loadSavedState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const TAB_ICONS = {
  Calculator,
  Landmark,
  Receipt,
};

export function Tools() {
  const saved = useMemo(() => (typeof window !== 'undefined' ? loadSavedState() : null), []);

  const [activeTab, setActiveTab] = useState('precio');
  const [priceState, setPriceState] = useState(() => ({
    ...DEFAULT_PRICE,
    ...(saved?.priceState || {}),
  }));
  const [wcState, setWcState] = useState(() => ({
    ...DEFAULT_WORKING_CAPITAL,
    ...(saved?.wcState || {}),
  }));
  const [ticketState, setTicketState] = useState(() => ({
    ...DEFAULT_AVG_TICKET,
    ...(saved?.ticketState || {}),
  }));

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ priceState, wcState, ticketState })
      );
    } catch {
      // Ignorar errores de cuota o modo privado
    }
  }, [priceState, wcState, ticketState]);

  // 1. Calculadora de Precio
  const priceCalc = useMemo(() => {
    const cf = parseNonNegative(priceState.fixedCosts);
    const cvu = parseNonNegative(priceState.variableUnitCost);
    const vol = parsePositive(priceState.volume);
    const marginPct = parsePositive(priceState.targetMarginPct);

    const errors = {
      fixedCosts: priceState.fixedCosts !== '' && cf === null ? 'Ingresa un valor ≥ 0.' : '',
      variableUnitCost:
        priceState.variableUnitCost !== '' && cvu === null ? 'Ingresa un valor ≥ 0.' : '',
      volume: priceState.volume !== '' && vol === null ? 'Debe ser mayor que 0.' : '',
      targetMarginPct:
        priceState.targetMarginPct !== '' && (marginPct === null || marginPct >= 100)
          ? 'Debe estar entre 1% y 99%.'
          : '',
    };

    if (cf === null || cvu === null || vol === null || marginPct === null || marginPct >= 100) {
      return { valid: false, errors };
    }

    const suggestedPrice = cvu / (1 - marginPct / 100);
    const unitContribution = suggestedPrice - cvu;
    const contributionPct = suggestedPrice > 0 ? (unitContribution / suggestedPrice) * 100 : 0;
    const breakEvenUnits = unitContribution > 0 ? cf / unitContribution : Infinity;
    const breakEvenMoney = Number.isFinite(breakEvenUnits) ? breakEvenUnits * suggestedPrice : Infinity;
    const estimatedProfit = suggestedPrice * vol - (cf + cvu * vol);

    return {
      valid: true,
      errors,
      suggestedPrice,
      unitContribution,
      contributionPct,
      breakEvenUnits,
      breakEvenMoney,
      estimatedProfit,
    };
  }, [priceState]);

  // 2. Calculadora de Capital de Trabajo
  const wcCalc = useMemo(() => {
    const sales = parsePositive(wcState.monthlySales);
    const cf = parseNonNegative(wcState.fixedCosts);
    const varPct = parseNonNegative(wcState.variablePct);
    const invDays = wcState.inventoryDays === '' ? 30 : parseNonNegative(wcState.inventoryDays);
    const recDays = wcState.receivableDays === '' ? 30 : parseNonNegative(wcState.receivableDays);
    const payDays = wcState.payableDays === '' ? 30 : parseNonNegative(wcState.payableDays);
    const cash = wcState.currentCash === '' ? null : parseNonNegative(wcState.currentCash);

    const errors = {
      monthlySales: wcState.monthlySales !== '' && sales === null ? 'Debe ser mayor que 0.' : '',
      fixedCosts: wcState.fixedCosts !== '' && cf === null ? 'Ingresa un valor ≥ 0.' : '',
      variablePct:
        wcState.variablePct !== '' && (varPct === null || varPct > 100)
          ? 'Ingresa un % entre 0 y 100.'
          : '',
      inventoryDays: invDays === null ? 'Ingresa días ≥ 0.' : '',
      receivableDays: recDays === null ? 'Ingresa días ≥ 0.' : '',
      payableDays: payDays === null ? 'Ingresa días ≥ 0.' : '',
      currentCash:
        wcState.currentCash !== '' && cash === null ? 'Ingresa efectivo ≥ 0.' : '',
    };

    if (
      sales === null ||
      cf === null ||
      varPct === null ||
      varPct > 100 ||
      invDays === null ||
      recDays === null ||
      payDays === null
    ) {
      return { valid: false, errors };
    }

    const cycleDays = invDays + recDays - payDays;
    const variableCostCOP = sales * (varPct / 100);
    const totalMonthlyCosts = cf + variableCostCOP;
    const dailyNeed = totalMonthlyCosts / 30;
    const workingCapital = cycleDays * dailyNeed;
    const cashDaysAvailable = cash !== null && dailyNeed > 0 ? cash / dailyNeed : null;
    const highLiquidityRisk = workingCapital > sales * 2;

    return {
      valid: true,
      errors,
      cycleDays,
      dailyNeed,
      workingCapital,
      cashDaysAvailable,
      highLiquidityRisk,
    };
  }, [wcState]);

  // 3. Calculadora de Ticket Promedio
  const ticketCalc = useMemo(() => {
    const sales = parsePositive(ticketState.totalSales);
    const tx = parsePositive(ticketState.transactions);
    const varTx =
      ticketState.variablePerTx === '' ? null : parseNonNegative(ticketState.variablePerTx);
    const marginPct = parsePositive(ticketState.targetMarginPct);

    const errors = {
      totalSales: ticketState.totalSales !== '' && sales === null ? 'Debe ser mayor que 0.' : '',
      transactions: ticketState.transactions !== '' && tx === null ? 'Debe ser mayor que 0.' : '',
      variablePerTx:
        ticketState.variablePerTx !== '' && varTx === null ? 'Ingresa un valor ≥ 0.' : '',
      targetMarginPct:
        ticketState.targetMarginPct !== '' && (marginPct === null || marginPct >= 100)
          ? 'Debe estar entre 1% y 99%.'
          : '',
    };

    if (sales === null || tx === null || marginPct === null || marginPct >= 100) {
      return { valid: false, errors };
    }

    const avgTicket = sales / tx;
    const marginPerTx = varTx !== null ? avgTicket - varTx : null;
    const up10Sales = sales * 1.1;
    const down10Sales = sales * 0.9;
    const equivalentExtraTx = avgTicket > 0 ? Math.ceil((sales * 0.1) / avgTicket) : 0;

    return {
      valid: true,
      errors,
      avgTicket,
      marginPerTx,
      up10Sales,
      down10Sales,
      equivalentExtraTx,
    };
  }, [ticketState]);

  const activeMeta =
    toolsContent.items.find((item) => item.id === activeTab) || toolsContent.items[0];

  return (
    <section
      id="herramientas"
      className="border-b border-slate-200 bg-[#F8FAFC] py-16 dark:border-slate-800 dark:bg-slate-900/40 sm:py-24"
    >
      <Container>
        <SectionTitle
          eyebrow={toolsContent.eyebrow}
          title={toolsContent.title}
          subtitle={toolsContent.subtitle}
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Calculadoras financieras"
              className="inline-flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-slate-800 dark:bg-slate-950"
            >
              {toolsContent.items.map((item) => {
                const Icon = TAB_ICONS[item.icono] || Calculator;
                const selected = item.id === activeTab;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(item.id)}
                    className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      selected
                        ? 'bg-[#1E3A8A] text-white dark:bg-[#0F766E]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#475569] dark:text-slate-400">
              {toolsContent.premise}
            </p>
          </div>
        </Reveal>

        {activeTab === 'precio' && (
          <ToolCard
            title={activeMeta.titulo}
            description={activeMeta.descripcion}
            formula={activeMeta.formula}
            formulaNotes={[
              'Margen de contribución unitario = Precio - Costo variable unitario.',
              'Punto de equilibrio en dinero = Unidades de equilibrio × Precio sugerido.',
            ]}
            onReset={() => setPriceState(DEFAULT_PRICE)}
            ctaHref="#contacto"
            ctaLabel={toolsContent.ctaLabel}
            analysisText={
              priceCalc.valid
                ? `Con un margen objetivo del ${priceState.targetMarginPct}%, tu punto de equilibrio es ${Math.ceil(priceCalc.breakEvenUnits)} unidades y la ganancia estimada es ${formatCOP(priceCalc.estimatedProfit)}.`
                : null
            }
            results={
              <>
                <ToolResult
                  label="Precio sugerido / ud"
                  value={priceCalc.valid ? formatCOP(priceCalc.suggestedPrice) : '—'}
                  explanation="Calculado desde tu costo variable y margen objetivo."
                />
                <ToolResult
                  label="Margen contribución / ud"
                  value={
                    priceCalc.valid
                      ? `${formatCOP(priceCalc.unitContribution)} (${priceCalc.contributionPct.toFixed(1)}%)`
                      : '—'
                  }
                  explanation="Aporte de cada unidad para cubrir costos fijos."
                />
                <ToolResult
                  label="Equilibrio (unidades)"
                  value={
                    priceCalc.valid && Number.isFinite(priceCalc.breakEvenUnits)
                      ? `${Math.ceil(priceCalc.breakEvenUnits).toLocaleString('es-CO')} uds`
                      : '—'
                  }
                  explanation="Unidades mínimas para no perder ni ganar."
                />
                <ToolResult
                  label="Equilibrio (COP)"
                  value={
                    priceCalc.valid && Number.isFinite(priceCalc.breakEvenMoney)
                      ? formatCOP(priceCalc.breakEvenMoney)
                      : '—'
                  }
                  explanation="Facturación mínima mensual requerida."
                />
                <div className="sm:col-span-2">
                  <ToolResult
                    label="Ganancia estimada al volumen"
                    value={priceCalc.valid ? formatCOP(priceCalc.estimatedProfit) : '—'}
                    tone={priceCalc.valid && priceCalc.estimatedProfit < 0 ? 'warn' : 'teal'}
                    explanation="Ingresos estimados menos costos fijos y variables totales."
                  />
                </div>
              </>
            }
          >
            <ToolInput
              id="price-fixed-costs"
              label="Costo fijo mensual"
              suffix="COP"
              placeholder="Ej. 4500000"
              value={priceState.fixedCosts}
              error={priceCalc.errors.fixedCosts}
              onChange={(v) => setPriceState((s) => ({ ...s, fixedCosts: v }))}
            />
            <ToolInput
              id="price-variable-unit"
              label="Costo variable unitario"
              suffix="COP"
              placeholder="Ej. 35000"
              value={priceState.variableUnitCost}
              error={priceCalc.errors.variableUnitCost}
              onChange={(v) => setPriceState((s) => ({ ...s, variableUnitCost: v }))}
            />
            <ToolInput
              id="price-volume"
              label="Volumen estimado mensual"
              suffix="uds"
              placeholder="Ej. 250"
              value={priceState.volume}
              error={priceCalc.errors.volume}
              onChange={(v) => setPriceState((s) => ({ ...s, volume: v }))}
            />
            <ToolInput
              id="price-margin"
              label="Margen objetivo"
              suffix="%"
              placeholder="30"
              value={priceState.targetMarginPct}
              error={priceCalc.errors.targetMarginPct}
              onChange={(v) => setPriceState((s) => ({ ...s, targetMarginPct: v }))}
            />
          </ToolCard>
        )}

        {activeTab === 'capital-trabajo' && (
          <ToolCard
            title={activeMeta.titulo}
            description={activeMeta.descripcion}
            formula={activeMeta.formula}
            formulaNotes={[
              'Costos variables ($) = Ventas mensuales × (% Costos variables ÷ 100).',
              'Necesidad diaria = (Costos fijos + Costos variables $) ÷ 30.',
            ]}
            onReset={() => setWcState(DEFAULT_WORKING_CAPITAL)}
            ctaHref="#contacto"
            ctaLabel={toolsContent.ctaLabel}
            alertBanner={
              wcCalc.valid && wcCalc.highLiquidityRisk ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold">Alerta de riesgo de liquidez</p>
                    <p className="mt-0.5">
                      Tu capital de trabajo requerido supera 2x tus ventas mensuales. Revisa plazos de cobro, inventario o negociación con proveedores.
                    </p>
                  </div>
                </div>
              ) : null
            }
            analysisText={
              wcCalc.valid
                ? `Tu ciclo de caja es de ${wcCalc.cycleDays} días y requiere ${formatCOP(wcCalc.workingCapital)} de capital de trabajo.`
                : null
            }
            results={
              <>
                <ToolResult
                  label="Ciclo de caja"
                  value={wcCalc.valid ? `${wcCalc.cycleDays} días` : '—'}
                  explanation="Días de inventario + días de cobro - días de pago."
                />
                <ToolResult
                  label="Necesidad diaria"
                  value={wcCalc.valid ? formatCOP(wcCalc.dailyNeed) : '—'}
                  explanation="Salida operativa promedio por día (base 30 días)."
                />
                <ToolResult
                  label="Capital de trabajo"
                  value={wcCalc.valid ? formatCOP(wcCalc.workingCapital) : '—'}
                  tone={wcCalc.highLiquidityRisk ? 'warn' : 'teal'}
                  explanation="Efectivo inmovilizado estimado para sostener el ciclo."
                />
                <ToolResult
                  label="Días de caja disponibles"
                  value={
                    wcCalc.valid && wcCalc.cashDaysAvailable !== null
                      ? `${wcCalc.cashDaysAvailable.toFixed(1)} días`
                      : 'Opcional'
                  }
                  explanation="Calculado si ingresas tu efectivo actual."
                />
              </>
            }
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <ToolInput
                id="wc-sales"
                label="Ventas mensuales promedio"
                suffix="COP"
                placeholder="Ej. 25000000"
                value={wcState.monthlySales}
                error={wcCalc.errors.monthlySales}
                onChange={(v) => setWcState((s) => ({ ...s, monthlySales: v }))}
              />
              <ToolInput
                id="wc-fixed"
                label="Costos fijos mensuales"
                suffix="COP"
                placeholder="Ej. 5000000"
                value={wcState.fixedCosts}
                error={wcCalc.errors.fixedCosts}
                onChange={(v) => setWcState((s) => ({ ...s, fixedCosts: v }))}
              />
              <ToolInput
                id="wc-var-pct"
                label="Costos variables (% ventas)"
                suffix="%"
                placeholder="Ej. 45"
                value={wcState.variablePct}
                error={wcCalc.errors.variablePct}
                onChange={(v) => setWcState((s) => ({ ...s, variablePct: v }))}
              />
              <ToolInput
                id="wc-cash"
                label="Efectivo actual"
                suffix="COP"
                optional
                placeholder="Ej. 8000000"
                value={wcState.currentCash}
                error={wcCalc.errors.currentCash}
                onChange={(v) => setWcState((s) => ({ ...s, currentCash: v }))}
              />
              <ToolInput
                id="wc-inv"
                label="Días de inventario"
                suffix="días"
                optional
                placeholder="30"
                value={wcState.inventoryDays}
                error={wcCalc.errors.inventoryDays}
                onChange={(v) => setWcState((s) => ({ ...s, inventoryDays: v }))}
              />
              <ToolInput
                id="wc-rec"
                label="Días de cobro a clientes"
                suffix="días"
                optional
                placeholder="30"
                value={wcState.receivableDays}
                error={wcCalc.errors.receivableDays}
                onChange={(v) => setWcState((s) => ({ ...s, receivableDays: v }))}
              />
              <div className="sm:col-span-2">
                <ToolInput
                  id="wc-pay"
                  label="Días de pago a proveedores"
                  suffix="días"
                  optional
                  placeholder="30"
                  value={wcState.payableDays}
                  error={wcCalc.errors.payableDays}
                  onChange={(v) => setWcState((s) => ({ ...s, payableDays: v }))}
                />
              </div>
            </div>
          </ToolCard>
        )}

        {activeTab === 'ticket-promedio' && (
          <ToolCard
            title={activeMeta.titulo}
            description={activeMeta.descripcion}
            formula={activeMeta.formula}
            formulaNotes={[
              'Ticket promedio = Ventas totales ÷ Número de transacciones.',
              'Equivalencia +10% = (Ventas × 0.10) ÷ Ticket promedio.',
            ]}
            onReset={() => setTicketState(DEFAULT_AVG_TICKET)}
            ctaHref="#contacto"
            ctaLabel={toolsContent.ctaLabel}
            analysisText={
              ticketCalc.valid
                ? `Subir tu ticket promedio un 10% equivale a vender ${ticketCalc.equivalentExtraTx.toLocaleString('es-CO')} transacciones más al mes.`
                : null
            }
            results={
              <>
                <ToolResult
                  label="Ticket promedio"
                  value={ticketCalc.valid ? formatCOP(ticketCalc.avgTicket) : '—'}
                  explanation="Ingreso promedio por pedido o cliente atendido."
                />
                <ToolResult
                  label="Margen por transacción"
                  value={
                    ticketCalc.valid && ticketCalc.marginPerTx !== null
                      ? formatCOP(ticketCalc.marginPerTx)
                      : 'Opcional'
                  }
                  explanation="Ticket menos costo variable por transacción."
                />
                <ToolResult
                  label="Si ticket sube +10%"
                  value={ticketCalc.valid ? formatCOP(ticketCalc.up10Sales) : '—'}
                  explanation="Nuevo ingreso estimado manteniendo volumen."
                />
                <ToolResult
                  label="Si ticket baja -10%"
                  value={ticketCalc.valid ? formatCOP(ticketCalc.down10Sales) : '—'}
                  tone="warn"
                  explanation="Riesgo de caída en facturación sin más clientes."
                />
                {ticketCalc.valid && (
                  <div className="rounded-xl border border-[#0F766E]/30 bg-[#0F766E]/5 p-4 text-sm text-[#0F172A] dark:border-teal-500/30 dark:bg-teal-950/30 dark:text-slate-100 sm:col-span-2">
                    Subir tu ticket promedio un 10% equivale a vender{' '}
                    <strong className="font-semibold text-[#0F766E] dark:text-teal-400">
                      {ticketCalc.equivalentExtraTx.toLocaleString('es-CO')}
                    </strong>{' '}
                    transacciones más al mes.
                  </div>
                )}
              </>
            }
          >
            <ToolInput
              id="ticket-sales"
              label="Ventas totales del período"
              suffix="COP"
              placeholder="Ej. 18000000"
              value={ticketState.totalSales}
              error={ticketCalc.errors.totalSales}
              onChange={(v) => setTicketState((s) => ({ ...s, totalSales: v }))}
            />
            <ToolInput
              id="ticket-tx"
              label="Número de transacciones"
              suffix="tx"
              placeholder="Ej. 300"
              value={ticketState.transactions}
              error={ticketCalc.errors.transactions}
              onChange={(v) => setTicketState((s) => ({ ...s, transactions: v }))}
            />
            <ToolInput
              id="ticket-var"
              label="Costo variable por transacción"
              suffix="COP"
              optional
              placeholder="Ej. 22000"
              value={ticketState.variablePerTx}
              error={ticketCalc.errors.variablePerTx}
              onChange={(v) => setTicketState((s) => ({ ...s, variablePerTx: v }))}
            />
            <ToolInput
              id="ticket-margin"
              label="Margen objetivo"
              suffix="%"
              placeholder="30"
              value={ticketState.targetMarginPct}
              error={ticketCalc.errors.targetMarginPct}
              onChange={(v) => setTicketState((s) => ({ ...s, targetMarginPct: v }))}
            />
          </ToolCard>
        )}
      </Container>
    </section>
  );
}
