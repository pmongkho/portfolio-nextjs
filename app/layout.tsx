import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
	metadataBase: new URL('https://www.eddymongkhonvilay.dev'),
	title: 'Phongsavanh “Eddy” Mongkhonvilay | .NET Full-Stack Software Engineer',
	description: 'Software engineer with a B.S. in Computer Science building full-stack web applications in C#, .NET 8, ASP.NET Core, Angular, TypeScript, PostgreSQL, and SQL Server.',
	openGraph: {
		title: 'Phongsavanh “Eddy” Mongkhonvilay | .NET Full-Stack Software Engineer',
		description: 'Software engineer with a B.S. in Computer Science building full-stack web applications in C#, .NET 8, ASP.NET Core, Angular, TypeScript, PostgreSQL, and SQL Server.',
		url: 'https://www.eddymongkhonvilay.dev/', type: 'website', siteName: 'Eddy Mongkhonvilay',
	},
	robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
		<html lang='en'>
			<body>
				{children}
			</body>
		</html>
	)
}
