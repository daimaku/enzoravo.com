// services-data.ts — los 4 servicios y "cómo trabajo" para /services.
// Estructura: cada servicio con número, título, descripción corta y outputs concretos.

export interface ServiceEntry {
  num: string;
  title_en: string;
  title_es: string;
  description_en: string;
  description_es: string;
  outputs_en: string[];
  outputs_es: string[];
  stack: string[];
}

export const services: ServiceEntry[] = [
  {
    num: '01',
    title_en: 'Backend Systems',
    title_es: 'Sistemas Backend',
    description_en: 'Distributed services and REST APIs in .NET. The unglamorous infrastructure that has to be there at 3am.',
    description_es: 'Servicios distribuidos y APIs REST en .NET. La infraestructura poco glamorosa que tiene que estar a las 3 de la mañana.',
    outputs_en: [
      'Microservices with messaging (RabbitMQ, MassTransit)',
      'REST APIs and OAuth integrations',
      'Distributed sagas and compensable transactions',
      'OWIN middleware, API gateways',
      'Performance tuning under load',
    ],
    outputs_es: [
      'Microservicios con mensajería (RabbitMQ, MassTransit)',
      'APIs REST e integraciones OAuth',
      'Sagas distribuidas y transacciones compensables',
      'Middleware OWIN, API gateways',
      'Performance tuning bajo carga',
    ],
    stack: ['C#', '.NET', 'NHibernate', 'Entity Framework', 'RabbitMQ', 'OWIN'],
  },
  {
    num: '02',
    title_en: 'Data & SQL',
    title_es: 'Datos y SQL',
    description_en: 'Database design, query optimization, and the kind of stored procedures that survive their second feature.',
    description_es: 'Diseño de bases de datos, optimización de queries, y stored procedures del tipo que sobreviven a su segunda feature.',
    outputs_en: [
      'MS SQL Server schema design and indexing',
      'Stored procedures and CTE-based queries',
      'Query optimization and execution plan analysis',
      'Reporting infrastructure (Jasper Reports)',
      'Migrations between database versions',
    ],
    outputs_es: [
      'Diseño de esquemas e índices en MS SQL Server',
      'Stored procedures y queries basadas en CTE',
      'Optimización de queries y análisis de planes de ejecución',
      'Infraestructura de reportes (Jasper Reports)',
      'Migraciones entre versiones de base de datos',
    ],
    stack: ['MS SQL Server', 'T-SQL', 'Stored Procedures', 'Jasper Reports'],
  },
  {
    num: '03',
    title_en: 'Desktop Applications',
    title_es: 'Aplicaciones de Escritorio',
    description_en: 'Enterprise desktop applications built to last. The kind where someone uses the same one for a decade.',
    description_es: 'Aplicaciones de escritorio enterprise hechas para durar. Del tipo donde alguien usa la misma una década.',
    outputs_en: [
      'VB.NET and C# desktop applications',
      'DevExpress UI and XtraReport integrations',
      'Bulk importers and data processing pipelines',
      'SQL Server connectivity and offline-ready modes',
      'Inventory, sales and back-office systems',
    ],
    outputs_es: [
      'Aplicaciones de escritorio en VB.NET y C#',
      'UI con DevExpress e integración de XtraReport',
      'Importadores masivos y pipelines de procesamiento',
      'Conectividad a SQL Server y modos offline-ready',
      'Sistemas de inventario, ventas y back-office',
    ],
    stack: ['VB.NET', 'C#', 'DevExpress', 'WinForms', 'XtraReport'],
  },
  {
    num: '04',
    title_en: 'Game Development',
    title_es: 'Desarrollo de Videojuegos',
    description_en: 'Unreal Engine and Unity work — gameplay, plugins, optimization, and the slow craft of building tools you will use once.',
    description_es: 'Trabajo en Unreal Engine y Unity — gameplay, plugins, optimización, y el oficio lento de construir herramientas que vas a usar una vez.',
    outputs_en: [
      'Unreal Engine 5 plugins and gameplay code (C++ / Blueprint)',
      'Unity gameplay systems and editor tooling',
      'Database integration for player progression and persistence',
      'Map and asset optimization, profiling, frame budgets',
      'Marketplace-ready packages (published on Fab)',
    ],
    outputs_es: [
      'Plugins y código de gameplay en Unreal Engine 5 (C++ / Blueprint)',
      'Sistemas de gameplay y herramientas de editor en Unity',
      'Integración con bases de datos para progresión y persistencia',
      'Optimización de mapas y assets, profiling, frame budgets',
      'Paquetes listos para marketplace (publicados en Fab)',
    ],
    stack: ['Unreal Engine 5', 'Unity 3D', 'C++', 'Blueprint', 'C#'],
  },
];

// "How I work" — 4 puntos sobre el approach profesional
export const workApproach = [
  {
    n: '01',
    title_en: 'Asynchronous by default',
    title_es: 'Asíncrono por defecto',
    desc_en: 'I work async — clear briefs, written specs, scheduled syncs. No surprise meetings.',
    desc_es: 'Trabajo asíncrono — briefs claros, specs escritos, syncs agendados. Sin reuniones sorpresa.',
  },
  {
    n: '02',
    title_en: 'Senior pairing',
    title_es: 'Pairing senior',
    desc_en: 'I pair with senior developers on code review. I do not coach juniors as a billable service.',
    desc_es: 'Hago pairing con desarrolladores senior en code review. No mentoreo a juniors como servicio facturable.',
  },
  {
    n: '03',
    title_en: 'Boring is a feature',
    title_es: 'El aburrimiento es una feature',
    desc_en: 'I default to boring, observable, well-documented systems. The kind that sleep through the night.',
    desc_es: 'Defaulto a sistemas aburridos, observables, bien documentados. Del tipo que duerme toda la noche.',
  },
  {
    n: '04',
    title_en: 'NDA respected',
    title_es: 'NDA respetado',
    desc_en: 'Whatever I built for someone else stays with them. What I show here is my own work.',
    desc_es: 'Todo lo que construí para otros queda con ellos. Lo que muestro acá es mi trabajo propio.',
  },
];
