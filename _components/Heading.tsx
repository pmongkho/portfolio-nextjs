import { profile } from '@/_data/portfolio'

export default function Heading() {
	return (
		<header id='home' className='hero section-shell'>
			<nav aria-label='Primary navigation' className='nav'>
				<a className='wordmark' href='#home' aria-label='Eddy Mongkhonvilay, home'>EM<span>.</span></a>
				<div className='nav-links'>
					<a href='#experience'>Experience</a>
					<a href='#projects'>Projects</a>
					<a href='#about'>About</a>
					<a href={profile.resume} target='_blank' rel='noreferrer'>Resume</a>
					<a href={profile.linkedin} target='_blank' rel='noreferrer'>LinkedIn</a>
					<a href={profile.github} target='_blank' rel='noreferrer'>GitHub</a>
					<a href={`mailto:${profile.email}`}>Email</a>
					<a href='#contact'>Contact</a>
				</div>
			</nav>
			<div className='hero-grid'>
				<div>
					<p className='eyebrow'>{profile.name}</p>
					<h1>Full-Stack<br /><span>Software Engineer</span></h1>
					<p className='hero-specialty'>.NET <i>/</i> Angular</p>
				</div>
				<div className='hero-copy'>
					<p className='lead'>Software engineer with a B.S. in Computer Science and 3+ years building, testing, and maintaining full-stack web applications in C#, .NET 8, ASP.NET Core, Angular, TypeScript, PostgreSQL, and SQL Server.</p>
					<p>Experienced with RESTful APIs, Entity Framework Core, SignalR, Microsoft Azure, Docker, and internal manufacturing-plant operations tools.</p>
					<div className='actions'>
						<a className='button primary' href={profile.resume} target='_blank' rel='noreferrer'>View resume</a>
						<a className='button' href='#projects'>View projects</a>
						<a className='button' href={profile.github} target='_blank' rel='noreferrer'>GitHub ↗</a>
						<a className='button' href={profile.linkedin} target='_blank' rel='noreferrer'>LinkedIn ↗</a>
						<a className='text-link' href={`mailto:${profile.email}`}>{profile.email}</a>
					</div>
				</div>
			</div>
			<div className='credentials' aria-label='Professional highlights'>
				<span><b>Location</b>{profile.location}</span>
				<span><b>Primary stack</b>.NET 8 + Angular</span>
				<span><b>Education</b>B.S. Computer Science</span>
			</div>
		</header>
	)
}
