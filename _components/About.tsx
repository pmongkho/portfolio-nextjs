import { stackGroups } from '@/_data/portfolio'

export default function About() {
	return <section id='about' className='section-shell content-section' aria-labelledby='about-title'>
		<div className='section-heading'><p className='eyebrow'>03 / About</p><h2 id='about-title'>Full-stack .NET<br />and Angular engineer.</h2></div>
		<div className='about-grid'>
			<div className='about-copy'>
				<p>I’m a software engineer with a B.S. in Computer Science and 3+ years building, testing, and maintaining full-stack web applications in C#, .NET 8, ASP.NET Core, Angular, TypeScript, PostgreSQL, and SQL Server.</p>
				<p>I work with RESTful APIs, Entity Framework Core, SignalR, Microsoft Azure, Docker, and internal manufacturing-plant operations tools, taking applications from data modeling and APIs through UI, integrations, and deployment.</p>
				<p>I’m interested in full-stack .NET, application development, enterprise software, internal tools, and business systems opportunities.</p>
			</div>
			<aside className='education' aria-label='Education'><p className='eyebrow'>Education</p><h3>B.S. in Computer Science<br />(Dean’s List)</h3><p>Fort Hays State University</p><p>Hays, KS · Dec 2023</p></aside>
		</div>
		<div className='stack' aria-labelledby='stack-title'><h3 id='stack-title'>Technical skills</h3><div className='stack-grid'>
			{stackGroups.map(group => <div key={group.name}><h4>{group.name}</h4><p>{group.items.join(' · ')}</p></div>)}
		</div></div>
	</section>
}
