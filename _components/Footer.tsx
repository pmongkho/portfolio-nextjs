import { profile } from '@/_data/portfolio'

export default function Footer() {
	return <footer id='contact' className='contact section-shell'>
		<p className='eyebrow'>04 / Contact</p>
		<div className='contact-grid'><div><h2>Let’s build<br />something useful.</h2></div><div className='contact-details'>
			<p>{profile.name}</p>
			<p>{profile.location}</p>
			<a href={`mailto:${profile.email}`}>{profile.email}</a>
			<a href={profile.resume} target='_blank' rel='noreferrer'>Resume ↗</a>
			<a href={profile.linkedin} target='_blank' rel='noreferrer'>LinkedIn ↗</a>
			<a href={profile.github} target='_blank' rel='noreferrer'>GitHub ↗</a>
			<a href={profile.portfolio}>{profile.portfolio.replace('https://', '')} ↗</a>
		</div></div>
		<div className='footer-line'><span>Full-Stack Software Engineer</span><span>.NET & Angular</span></div>
	</footer>
}
