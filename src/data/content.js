/**
 * ARCHIVO CENTRAL DE CONTENIDO
 * Edita aquí todos los textos, enlaces, servicios, casos y datos de contacto.
 * Los campos marcados con [CONFIRMAR] deben verificarse antes de publicar.
 */

export const siteConfig = {
  brandName: 'Andrés Mena',
  role: 'Data/BI, Finanzas Operativas y Desarrollo Web Full Stack',
  location: 'Bogotá, Colombia',
  availability: 'Trabajo remoto con PYMES, startups y emprendedores en LATAM',
  email: 'valerio_mena@hotmail.com',
  whatsapp: '573003019962',
  linkedin: 'https://www.linkedin.com/in/andres-mena',
  github: 'https://github.com/valeriomena',
  // [CONFIRMAR] Reemplaza por tu URL real de Cal.com y tu endpoint de Formspree
  calLink: 'https://cal.com/tu-usuario/diagnostico',
  formspreeEndpoint: 'https://formspree.io/f/tu-form-id',
};

export const contact = {
  // Obtén el ID en https://formspree.io -> New Form -> copiar el código tras /f/ (ej. "xyzabcde")
  formspreeId: 'TU_FORMSPREE_ID',
  // Reemplaza por tu URL real de Cal.com (ej. "https://cal.com/valeriomena/diagnostico")
  calUrl: 'https://cal.com/tu-usuario/diagnostico',
  email: 'valerio_mena@hotmail.com',
  whatsapp: '573003019962',
  linkedin: 'https://www.linkedin.com/in/andres-mena',
  github: 'https://github.com/valeriomena',
};

export const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Casos', href: '#casos' },
  { label: 'Cómo trabajo', href: '#proceso' },
  { label: 'Recursos', href: '#recursos' },
];

export const heroContent = {
  eyebrow: 'Data/BI · Finanzas/Operación · Full Stack con IA',
  title: 'Convierte datos dispersos y procesos lentos en decisiones con claridad',
  subtitle:
    'Ayudo a PYMES, startups y emprendedores a ordenar sus números con Power BI, Excel avanzado y desarrollo web full stack con IA aplicada. Menos hojas sueltas y más control operativo para crecer sin fricción.',
  primaryCTA: { label: 'Agendar diagnóstico', href: '#contacto' },
  secondaryCTA: { label: 'Ver servicios', href: '#servicios' },
};

export const problemsContent = {
  eyebrow: 'Problemas que resuelvo',
  title: 'Cuando el negocio crece más rápido que tus controles',
  subtitle:
    'Si te reconoces en alguno de estos escenarios, el problema no es falta de esfuerzo: es falta de estructura de datos.',
  items: [
    {
      icon: 'TrendingDown',
      title: 'Cierras el mes sin saber tu rentabilidad real',
      description:
        'Tienes ventas y gastos repartidos en archivos que no cruzan bien, y descubres tarde dónde se fue el margen o qué producto deja menos.',
      audience: 'Para PYMES y emprendedores con hojas sueltas',
    },
    {
      icon: 'Clock',
      title: 'Dependes de reportes manuales que consumen horas',
      description:
        'Armar indicadores, revisar inventarios o conciliar cifras toma demasiado tiempo cada semana y abre la puerta a errores humanos.',
      audience: 'Para equipos comerciales, logísticos o administrativos',
    },
    {
      icon: 'Layers',
      title: 'Tu operación o web se queda corta frente a lo que vendes',
      description:
        'Los procesos comerciales o las herramientas digitales que usas hoy ya no sostienen el ritmo de pedidos, citas o clientes.',
      audience: 'Para startups y negocios en expansión',
    },
  ],
};

export const servicesContent = {
  eyebrow: 'Servicios',
  title: 'Soluciones acotadas para ordenar números y operación',
  subtitle:
    'Cada servicio se entrega con alcance definido, documentación clara y foco en decisiones accionables.',
  items: [
    {
      id: 'tableros-bi',
      icon: 'BarChart3',
      lane: 'Principal · Data/BI',
      title: 'Tableros de control comercial y financiero',
      description:
        'Centraliza ventas, márgenes, inventarios y KPIs en vistas claras para decidir rápido con datos confiables.',
      deliverables: [
        'Levantamiento de KPIs clave',
        'Limpieza y modelado en Power BI o Excel',
        'Tablero interactivo y guía de actualización',
      ],
      cta: 'Solicitar tablero',
      href: '#contacto',
    },
    {
      id: 'modelos-financieros',
      icon: 'Calculator',
      lane: 'Principal · Finanzas',
      title: 'Modelos financieros, simuladores y control de costos',
      description:
        'Estructura proyecciones, punto de equilibrio y control de costos o mermas para proteger tu caja y tus márgenes.',
      deliverables: [
        'Modelo en Excel con reglas documentadas',
        'Cálculo de costos fijos, variables y punto de equilibrio',
        'Resumen ejecutivo de hallazgos',
      ],
      cta: 'Pedir modelo o simulación',
      href: '#contacto',
    },
    {
      id: 'desarrollo-fullstack',
      icon: 'Code2',
      lane: 'Secundario · Full Stack + IA',
      title: 'Desarrollo web full stack con IA aplicada',
      description:
        'Construye aplicaciones web a medida que ordenan flujos internos, datos o captación cuando una plantilla no alcanza.',
      deliverables: [
        'Frontend y backend desplegados en la nube',
        'Integración práctica de IA cuando aporta ahorro real',
        'Código fuente y guía breve de operación',
      ],
      cta: 'Cotizar desarrollo web',
      href: '#contacto',
    },
    {
      id: 'estructura-comercial',
      icon: 'Users',
      lane: 'Principal · Operación',
      title: 'Estructura comercial y seguimiento de equipos',
      description:
        'Ordena metas, indicadores, manejo de objeciones y rutinas de seguimiento para elevar conversión y constancia.',
      deliverables: [
        'Diagnóstico de embudo y operación comercial',
        'Estructura de KPIs de seguimiento semanal',
        'Plan de acción práctico de 30 días',
      ],
      cta: 'Revisar estructura comercial',
      href: '#contacto',
    },
  ],
};

export const processContent = {
  eyebrow: 'Cómo trabajo',
  title: 'Un proceso simple en cuatro pasos',
  subtitle:
    'Sin reuniones eternas ni tecnicismos innecesarios. Cada etapa entrega claridad antes de pasar a la siguiente.',
  steps: [
    {
      number: '01',
      title: 'Diagnóstico',
      description:
        'Revisamos tu situación actual, tus datos o flujos y definimos el alcance exacto.',
    },
    {
      number: '02',
      title: 'Diseño y modelo',
      description:
        'Estructuramos la lógica, las métricas o la arquitectura antes de construir.',
    },
    {
      number: '03',
      title: 'Implementación',
      description:
        'Desarrollamos el tablero, modelo o aplicación web con validaciones claras.',
    },
    {
      number: '04',
      title: 'Entrega y ajuste',
      description:
        'Probamos juntos, ajustamos detalles y dejamos todo listo para operar.',
    },
  ],
};

export const caseStudiesContent = {
  eyebrow: 'Casos de estudio',
  title: 'Trabajo aplicado en finanzas, operación y software',
  subtitle:
    'Proyectos propios desplegados en producción y experiencia real gestionando métricas, auditoría y equipos.',
  primaryCases: [
    {
      id: 'yabal-admin',
      featured: true,
      lane: 'Full Stack + Finanzas + IA',
      title: 'Control de catálogo, compras, finanzas y promociones con IA',
      client: 'Yabal Admin · Proyecto propio (~28h)',
      summary:
        'Aplicación web full stack para negocios tipo catálogo que centraliza compras, ventas, pagos (Nequi/Bolt), punto de equilibrio en vivo y dos funciones asistidas con Google Gemini.',
      problem:
        'Registrar facturas de compra a mano, calcular punto de equilibrio por fuera y decidir promociones sin cruzar ventas históricas con inventario lento consume tiempo y margina errores.',
      solution:
        'Construí una app web en TypeScript, React (Vite), Node.js, Express y MongoDB Atlas (frontend en Vercel y backend en Render), con cálculo financiero en vivo e integración de Google Gemini.',
      highlights: [
        'IA 1 (OCR de factura): sube una foto y Gemini extrae los datos para autocompletar el formulario de compra.',
        'IA 2 (combos y promociones): analiza ventas históricas y stock para sugerir combos con descuento sobre productos lentos.',
        'Módulo financiero en vivo: calcula punto de equilibrio desde costos fijos, costos variables y ventas.',
      ],
      result:
        'Centraliza la operación diaria en una sola app, reduce la captura manual y elimina el cálculo aislado de punto de equilibrio.',
      stack: [
        'TypeScript',
        'React',
        'Vite',
        'Node.js',
        'Express',
        'MongoDB Atlas',
        'Google Gemini',
        'Vercel',
        'Render',
      ],
      demoUrl: 'https://yabal-app.vercel.app/',
      repoUrl: 'https://github.com/valeriomena/yabal-admin',
      media: [
        { src: '/images/yabal/dashboard-home.png', alt: 'Panel Operativo Yabal' },
        { src: '/images/yabal/03-catalogo.png', alt: 'Inventario actual de catálogo' },
        { src: '/images/yabal/05-compras-lista.png', alt: 'Carga masiva por Excel y facturas registradas' },
        { src: '/images/yabal/arquitectura.png', alt: 'Diagrama de arquitectura de Yabal Admin' },
        { src: '/images/yabal/ia-ocr-factura.gif', alt: 'GIF: carga asistida de factura con OCR de Gemini' },
        { src: '/images/yabal/ia-combos-promociones.gif', alt: 'GIF: generación de combos y promociones con IA' },
      ],
      // Diagramas técnicos para el modal "Ver lógica ▸"
      diagrams: [
        {
          tab: 'Arquitectura',
          src: '/images/Diagramas/diagrama-01-arquitectura_.svg',
          alt: 'Diagrama de arquitectura de Yabal Admin: React/Vite en Vercel, Node/Express en Render, MongoDB Atlas y Google Gemini',
          description:
            'Frontend React + Vite, backend Node/Express, MongoDB Atlas y Google Gemini para OCR de facturas y combos.',
        },
        {
          tab: 'IA — OCR factura',
          src: '/images/Diagramas/diagrama-02-flujo-ia-ocr.svg',
          alt: 'Flujo de OCR: usuario sube foto de factura, Gemini extrae datos y autocompleta el formulario de compra',
          description:
            'Foto de factura → OCR con Gemini → extracción de datos → formulario de compra autocompletado → guardado en MongoDB.',
        },
        {
          tab: 'IA — Combos',
          src: '/images/Diagramas/diagrama-03-flujo-ia-combos.svg',
          alt: 'Flujo de combos: ventas históricas y stock analizados por Gemini, sugerencia de combos y descuento calculado',
          description:
            'Ventas históricas + stock → Gemini identifica productos de rotación lenta → promoción con descuento calculado.',
        },
        {
          tab: 'Financiero',
          src: '/images/Diagramas/diagrama-04-flujo-financiero.svg',
          alt: 'Flujo financiero: costos fijos, costos variables y ventas alimentan el cálculo de punto de equilibrio en vivo',
          description:
            'Costos fijos + variables + ventas → cálculo en vivo del punto de equilibrio → umbral de unidades y lectura financiera.',
        },
      ],
    },
    {
      id: 'bliss-esmalte',
      featured: false,
      lane: 'SaaS MERN + Finanzas + Operación',
      title: 'Gestión de agenda, finanzas y equipo en salones',
      client: 'Bliss Esmalté · Proyecto propio (~56h)',
      summary:
        'Sistema web tipo SaaS para salones de uñas y belleza que une agendamiento, alertas, vista por empleado, control financiero con punto de equilibrio y comisiones, y contacto por WhatsApp.',
      problem:
        'Administrar citas en chats sueltos, calcular comisiones a mano y no ver con claridad costos fijos, variables ni citas por confirmar genera desorden y pérdida de ingresos.',
      solution:
        'Desarrollé el sistema con React 18, Vite 5, React Router 6, Tailwind 3, Node.js, Express 4 y Mongoose 7 (MongoDB), con seguridad JWT, bcryptjs, helmet, Joi y tareas node-cron.',
      highlights: [
        'Vista de empleados: ingresos generados, clientes atendidos, ventas, próximas agendas y alertas por vencer o confirmar.',
        'Módulo financiero: punto de equilibrio, ventas mensuales, costos fijos/variables y asignación de comisiones.',
        'Botón de WhatsApp con mensaje predeterminado (app en móvil o WhatsApp Web en PC).',
      ],
      result:
        'Unifica agenda, seguimiento de clientes, comisiones y finanzas en un solo flujo desplegado en Netlify y Render (bliss-esmalte-api).',
      stack: [
        'React 18',
        'Vite 5',
        'React Router 6',
        'Tailwind 3',
        'Node.js',
        'Express 4',
        'Mongoose 7',
        'JWT',
        'node-cron',
        'Netlify',
        'Render',
      ],
      demoUrl: 'https://bliss-esmalte.netlify.app/',
      repoUrl: 'https://github.com/valeriomena/bliss-esmalte',
      media: [
        { src: '/images/bliss/modulo-financiero.png', alt: 'Módulo financiero: punto de equilibrio y comisiones' },
        { src: '/images/bliss/vista-empleado-finanzas.gif', alt: 'GIF: vista de empleado y módulo financiero de Bliss Esmalté' },
      ],
      // Diagramas técnicos para el modal "Ver lógica ▸"
      diagrams: [
        {
          tab: 'Arquitectura',
          src: '/images/Diagramas/diagrama-01-arquitectura.svg',
          alt: 'Diagrama de arquitectura de Bliss Esmalté: React 18 + Vite en Netlify, Node/Express en Render, MongoDB Atlas y módulos funcionales',
          description:
            'React 18 + Vite 5 en Netlify, Node/Express 4 en Render, MongoDB Atlas, módulos funcionales, node-cron y botón WhatsApp.',
        },
        {
          tab: 'Financiero',
          src: '/images/Diagramas/diagrama-02-flujo-financiero.svg',
          alt: 'Flujo financiero de Bliss: costos fijos, variables y ventas mensuales calculan punto de equilibrio y comisiones',
          description:
            'Costos fijos + variables + ventas → punto de equilibrio y comisiones → indicadores por especialista y período.',
        },
        {
          tab: 'Flujo empleado',
          src: '/images/Diagramas/diagrama-03-flujo-empleado.svg',
          alt: 'Flujo del empleado: agenda, atención, venta registrada, ingreso + comisión y alertas automáticas de citas',
          description:
            'Agenda → atención → venta → ingreso + comisión → alertas de próximas agendas, por vencer o confirmar.',
        },
      ],
    },
    {
      id: 'minsalud-pisis',
      featured: false,
      lane: 'Data/Finanzas + Cumplimiento',
      title: 'Auditoría y validación de soportes de gasto en salud pública',
      client: 'MinSalud Colombia · Plataforma PISIS',
      summary:
        'Seguimiento, auditoría y control financiero de recursos transferidos a entidades territoriales para programas de salud pública, con tableros en Power BI y simuladores en Excel.',
      problem:
        'Validar ejecución presupuestal, nóminas, contratos y rendimientos financieros de múltiples entes territoriales requiere trazabilidad rigurosa y cero errores de cálculo.',
      solution:
        'Audité soportes de gasto, validé consistencia en PISIS, implementé modelos de seguimiento en Power BI y Excel avanzado y elaboré simuladores de capital, indexación e intereses.',
      highlights: [
        'Revisión integral de soportes de gasto y consistencia normativa en plataforma PISIS.',
        'Modelos de seguimiento por departamento en Power BI y Excel avanzado.',
        'Estandarización de trazabilidad bajo metodologías OKR / Hoshin Kanri.',
      ],
      // [CONFIRMAR] Verificar si el monto final a publicar es >$4.000 millones COP o >$480 millones según tu HV
      result:
        'Procesos de reintegro al Tesoro Nacional por más de $4.000 millones COP [CONFIRMAR cifra exacta].',
      stack: [
        'Power BI',
        'Excel Avanzado',
        'PISIS',
        'Simuladores Financieros',
        'OKR / Hoshin Kanri',
      ],
      demoUrl: null,
      repoUrl: null,
      media: [],
      diagrams: [],
    },
    {
      id: 'movistar-fvd',
      featured: false,
      lane: 'Consultoría Comercial + Métricas',
      title: 'Aumento de conversión en fuerza de venta directa',
      client: 'Movistar · Zona sur de Cali',
      summary:
        'Liderazgo operativo en campo y análisis de datos de desempeño comercial para optimizar rutas, cobertura territorial y efectividad de cierre en telecomunicaciones.',
      problem:
        'Potenciar la productividad de un equipo de venta directa en campo priorizando zonas con mayor oportunidad y mejorando el cierre en puntos de alto tráfico.',
      solution:
        'Acompañé a más de 15 asesores en campo, ajusté tácticas en puntos de alto tráfico y analicé datos de desempeño para enfocar rutas y aperturas de nuevos conjuntos.',
      highlights: [
        'Acompañamiento táctico en campo a más de 15 asesores comerciales.',
        'Priorización de rutas y zonas con base en datos de vacancia y desempeño.',
        'Coordinación de aperturas comerciales junto a áreas técnicas.',
      ],
      result: '+25% promedio mensual en tasa de conversión durante el período reportado.',
      stack: [
        'KPIs Comerciales',
        'Análisis Territorial',
        'Liderazgo en Campo',
        'Optimización de Conversión',
      ],
      demoUrl: null,
      repoUrl: null,
      media: [],
      diagrams: [],
    },
  ],
  secondaryCases: [
    {
      id: 'cortavientos',
      tag: 'Emprendimiento propio',
      title: 'Cortavientos Reflectivos (Cali y Bogotá)',
      description:
        'Creación y operación de marca propia con venta directa, redes sociales y marketplaces, gestionando inventarios, facturación, costos y negociación con proveedores.',
    },
    {
      id: 'olimpica',
      tag: 'Logística e inventarios',
      title: 'Supermercados Olímpica — Gestión logística y mermas',
      description:
        'Liderazgo del proceso logístico de surtido, relación con proveedores clave y control de inventarios enfocado en eficiencia operativa y reducción observable de mermas.',
    },
  ],
};

export const resourcesContent = {
  eyebrow: 'Recursos',
  title: 'Guías prácticas en preparación',
  subtitle:
    'Notas directas para resolver dudas frecuentes antes de invertir en tableros, modelos o desarrollo a medida.',
  items: [
    {
      tag: 'Próximamente · KPIs',
      title: 'Cómo elegir qué KPIs de ventas y margen mirar cada semana',
      description:
        'Define indicadores accionables para PYMES que quieren dejar de revisar decenas de cifras sin contexto.',
    },
    {
      tag: 'Próximamente · Arquitectura',
      title: 'Cuándo pasar de hojas de Excel sueltas a un tablero o una app web',
      description:
        'Criterios claros para saber si basta con ordenar Power Query o si conviene construir software propio.',
    },
    {
      tag: 'Próximamente · Finanzas',
      title: 'Cómo armar un modelo de costos y precios sin perder margen',
      description:
        'Separa costos fijos, variables y mermas antes de definir tarifas, combos o promociones.',
    },
  ],
};

export const socialProofContent = {
  eyebrow: 'Respaldo y credenciales',
  title: 'Experiencia comprobable en datos, operación y desarrollo',
  subtitle:
    'Aún no publico testimonios escritos en esta página; respaldo mi trabajo con formación, métricas documentadas y referencias verificables.',
  metrics: [
    { value: '+25%', label: 'Promedio mensual en tasa de conversión (Movistar)' },
    { value: '+20%', label: 'Incremento en ventas en menos de 3 meses (Tigo)' },
    { value: '>95%', label: 'Indicadores de efectividad y satisfacción (MEDT SAS)' },
  ],
  credentials: [
    'Administración de Empresas Comerciales — Univ. Colegio Mayor de Cundinamarca',
    'Tecnología en Sistematización de Datos — Univ. Distrital Francisco José de Caldas',
    'Desarrollo Web Full Stack — Ada School / PROtalento',
  ],
  referencesNote:
    'Referencias laborales y de proyectos disponibles bajo solicitud (sujeto a autorización previa de cada contacto).',
};

export const contactContent = {
  eyebrow: 'Contacto',
  title: 'Cuéntame qué está frenando tus reportes, tus números o tu operación',
  subtitle:
    'Podemos revisar tu caso en una llamada breve de diagnóstico o por mensaje. Respondo con una ruta clara y sin compromiso.',
  primaryCTA: 'Agendar diagnóstico',
  helperText:
    'Sin formularios largos ni información sensible: basta un resumen de 3 a 5 líneas.',
};
