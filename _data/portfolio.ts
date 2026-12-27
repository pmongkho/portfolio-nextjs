export const profile = {
	name: 'Phongsavanh (Eddy) Mongkhonvilay',
	shortName: 'Eddy Mongkhonvilay',
	location: 'Emporia, KS',
	email: 'pmongkho12@gmail.com',
	portfolio: 'https://www.eddymongkhonvilay.dev/',
	github: 'https://github.com/pmongkho',
	linkedin: 'https://www.linkedin.com/in/pmongkho',
	resume: '/Eddy_Mongkhonvilay_Resume_2026.pdf',
} as const

export interface ExperienceItem {
	id: string
	dates: string
	location: string
	organization: string
	title: string
	description: string
	highlights: string[]
}

export interface Project {
	id: string
	title: string
	context: string
	summary: string
	stack: string[]
	problem: string
	role: string
	features: string[]
	architecture?: string[]
	decisions?: string[]
	repository?: string
	repositoryNote?: string
}

export const experiences: ExperienceItem[] = [
	{
		id: 'azula',
		dates: 'Jun 2022 – Present',
		location: 'Emporia, KS',
		organization: 'Azula Investment Group LLC',
		title: 'Full-Stack Software Engineer (Founder)',
		description:
			'Build and maintain a production client booking, payment, and operations web platform in C#, .NET 8, ASP.NET Core, Angular, TypeScript, and PostgreSQL.',
		highlights: [
			'Wrote RESTful Web APIs using ASP.NET Core Identity, Entity Framework Core migrations, JWT admin auth, and backend unit tests, connecting Square API for payments and Quo SMS for automated client texts.',
			'Set up normalized PostgreSQL and SQL Server schemas and deployed services, CORS policies, and file-upload workflows on Microsoft Azure (App Services, Blob Storage), Render, and Vercel.',
			'Built Angular admin dashboards and client intake portals with TypeScript, RxJS, and Tailwind CSS, working directly with staff and clients to troubleshoot bugs and ship workflow updates.',
		],
	},

	{
		id: 'simmons',
		dates: 'Oct 2023 – Apr 2025, Dec 2025 – Present',
		location: 'Emporia, KS',
		organization: 'Simmons Pet Food, Inc.',
		title: 'Production & Packaging Operations (Internal Tools)',
		description:
			'Work in plant production and packaging operations while building internal web tools that replace paper floor logs and manual spreadsheet prep.',
		highlights: [
			'Built a Fuel Operations Management web app (ASP.NET Core, Angular, PostgreSQL) with digital entry forms, draft saving, supervisor gauge sign-off workflows, role-based admin pages, and automated email notifications.',
			'Wrote Python PDF batch-plan sorting tools and Oracle JD Edwards ERP export utilities so operators and supervisors can review daily production numbers faster with fewer manual errors.',
			'Gathered feedback directly from floor operators and supervisors to fix edge cases and keep internal tools practical during daily shifts.',
		],
	},

	{
		id: 'fhsu',
		dates: 'Nov 2023 – Jan 2024',
		location: 'Hays, KS',
		organization: 'Fort Hays State University',
		title: 'Undergraduate Research Assistant',
		description:
			'Contributed to PlastomeBurstAndAlign under Dr. Michael Gruenstaedl, refactoring bioinformatics Python modules (Biopython, MAFFT) into cleaner classes for automated genome sequencing alignment.',
		highlights: [
			'Wrote and ran benchmarking test scripts to validate genomic dataset extraction and keep multi-step analysis runs dependable.',
		],
	},
]

export const projects: Project[] = [
	{
		id: 'market-scanner',
		title: 'Real-Time Market Scanner & Analyzer',
		context: 'C#, .NET, ASP.NET Core, SignalR, Angular, PostgreSQL, Docker',
		summary: 'Provider-neutral market scanner ingesting Alpaca streams into a thread-safe per-symbol state manager with SignalR updates, startup-validated scoring weights, America/New_York market-session classification with DST handling, and PostgreSQL storage.',
		stack: ['C#', '.NET', 'ASP.NET Core', 'SignalR', 'Angular', 'PostgreSQL', 'Docker'],
		problem: 'Live market data needs to be ingested, scored, and classified continuously, with session timing that stays correct across America/New_York daylight-saving changes.',
		role: 'Designed and built the scanner, per-symbol state manager, SignalR dashboard updates, scoring validation, session classification, and PostgreSQL storage.',
		features: [
			'Alpaca stream ingestion into a thread-safe per-symbol state manager',
			'SignalR updates to an Angular dashboard',
			'Startup-validated scoring weights',
			'America/New_York market-session classification with DST handling',
			'PostgreSQL storage for signals, alerts, and outcomes',
		],
		architecture: ['Alpaca streams', 'Per-symbol state manager', 'SignalR', 'Angular dashboard', 'PostgreSQL'],
		decisions: [
			'Kept the scanner provider-neutral so market-data ingestion stays separate from scoring and dashboard updates.',
			'Validated scoring weights at startup and stored signals, alerts, and outcomes in PostgreSQL.',
		],
		repositoryNote: 'Private repository — code available on request.',
	},
	{
		id: 'ai-consultation',
		title: 'AI Client Consultation & Intake Platform',
		context: 'ASP.NET Core, .NET 8, Angular, PostgreSQL, OpenAI API, Docker',
		summary: 'Multi-tenant-ready consultation app with an Angular frontend, ASP.NET Core REST API, PostgreSQL, OpenAI Responses API for guided project intake and price estimation, unit tests, and Docker Compose.',
		stack: ['ASP.NET Core', '.NET 8', 'Angular', 'PostgreSQL', 'OpenAI API', 'Docker'],
		problem: 'Project intake needs a guided consultation path that captures requirements and produces a consistent price estimate.',
		role: 'Built the Angular frontend, ASP.NET Core REST API, PostgreSQL data layer, OpenAI Responses API intake flow, unit tests, and Docker Compose setup.',
		features: [
			'Guided project intake and price estimation',
			'Angular frontend with ASP.NET Core REST API',
			'PostgreSQL storage',
			'OpenAI Responses API consultation flow',
			'Backend unit tests and Docker Compose for local and deployed environments',
		],
		architecture: ['Angular client', 'ASP.NET Core REST API', 'PostgreSQL', 'OpenAI Responses API'],
		repositoryNote: 'Code available on request.',
	},
	{
		id: 'fuel-operations',
		title: 'Fuel Operations Management Web App',
		context: 'Simmons Pet Food, Inc. / Internal Tools',
		summary: 'Internal web app that replaces paper floor logs with digital entry forms, draft saving, supervisor gauge sign-off workflows, role-based admin pages, and automated email notifications.',
		stack: ['ASP.NET Core', 'Angular', 'PostgreSQL'],
		problem: 'Plant fuel operations relied on paper logs and manual tracking, which slowed supervisor review and daily reporting.',
		role: 'Built the internal Fuel Operations Management web app used in production and packaging operations at Simmons Pet Food, Inc.',
		features: [
			'Digital entry forms',
			'Draft saving',
			'Supervisor gauge sign-off workflows',
			'Role-based admin pages',
			'Automated email notifications',
		],
		architecture: ['Angular client', 'ASP.NET Core REST API', 'PostgreSQL'],
		repositoryNote: 'Private internal repository — code available on request.',
	},
	{
		id: 'erp-automation',
		title: 'PDF Batch-Plan Sorting & JD Edwards Export Utilities',
		context: 'Simmons Pet Food, Inc. / Internal Tools',
		summary: 'Python PDF batch-plan sorting tools and Oracle JD Edwards ERP export utilities that help operators and supervisors review daily production numbers faster with fewer manual errors.',
		stack: ['Python', 'Oracle JD Edwards', 'PDF Processing'],
		problem: 'Daily production review depended on manual spreadsheet prep and slow export of ERP batch-plan documents.',
		role: 'Wrote the internal Python sorting tools and JD Edwards export utilities used by operators and supervisors.',
		features: [
			'PDF batch-plan sorting',
			'Oracle JD Edwards ERP export utilities',
			'Faster daily production review',
			'Fewer manual spreadsheet errors',
		],
	},
]

export const stackGroups = [
	{ name: 'Backend', items: ['C#', '.NET 8', 'ASP.NET Core', 'Entity Framework Core', 'ASP.NET Core Identity', 'LINQ', 'RESTful APIs', 'SignalR', 'JSON', 'JWT Auth', 'Swagger', 'Python'] },
	{ name: 'Frontend', items: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'Tailwind CSS', 'HTML5', 'CSS3'] },
	{ name: 'Databases', items: ['PostgreSQL', 'SQL Server', 'Relational Schema Design', 'EF Core Migrations', 'SQL Queries & Optimization'] },
	{ name: 'Cloud, DevOps & Integrations', items: ['Microsoft Azure (App Services, Blob Storage)', 'Docker', 'Docker Compose', 'Render', 'Vercel', 'Git', 'GitHub', 'Square API', 'Quo SMS', 'Unit Testing', 'Agile/Scrum'] },
] as const
