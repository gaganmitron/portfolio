import { ArrowRight, ArrowUpRight, Building2, Code2, Cpu, Github, Linkedin, Mail, ShieldCheck, Workflow } from 'lucide-react';
import Decrypt from './decrypt';
import Lattice from './lattice';
import Terminal from './terminal';
import Tilt from './tilt';
import ProjectArt from './project-art';
import ProjectInquiry from './project-inquiry';
import { projects } from './projects';

const EMAIL = 'gagankumarks788@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/gagankumar-ks81057647/';
const GITHUB = 'https://github.com/gaganmitron';

const services = [
  { icon: Code2, title: 'Software engineering', text: 'Full-stack web applications, custom business software, APIs and system integrations.', tags: ['Web applications', 'Backend & APIs', 'Dashboards'] },
  { icon: Workflow, title: 'AI & automation', text: 'Applied AI, intelligent workflows and automation that reduce repetitive manual work.', tags: ['AI applications', 'Computer vision', 'Workflow automation'] },
  { icon: ShieldCheck, title: 'Cybersecurity', text: 'Secure development, authorized application security assessments and vulnerability remediation.', tags: ['Application security', 'Security testing', 'Secure systems'] },
  { icon: Cpu, title: 'Embedded systems & IoT', text: 'Connected devices, firmware development, hardware integration and practical prototypes.', tags: ['Embedded software', 'Sensor integration', 'IoT systems'] },
];

const research = [
  { title: 'Post-quantum cryptography', status: 'Active' },
  { title: 'AI for real-world systems', status: 'Ongoing' },
  { title: 'Security at the edge', status: 'Exploring' },
];

const stack = ['TypeScript', 'Python', 'React', 'Laravel', 'PostgreSQL', 'Redis', 'Linux', 'Whisper', 'Computer vision', 'LLM agents', 'Tamarin', 'ProVerif', 'Java', 'Kotlin'];

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav">
        <a className="logo" href="#top">&gt; gagan_kumar_ks<span className="caret" aria-hidden="true" /></a>
        <nav aria-label="Main">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#research">Research</a>
          <a href="#about">About</a>
        </nav>
        <a className="nav-cta" href="#contact">Contact</a>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <Lattice />
          <div className="wrap hero-inner">
            <p className="availability"><span aria-hidden="true" /> Available for freelance projects</p>
            <p className="hello">Hi, I&apos;m <strong>Gagan Kumar KS</strong></p>
            <h1><Decrypt text="I build systems" duration={750} /><br /><Decrypt text="that" delay={250} duration={450} /> <span className="hl"><Decrypt text="hold up." delay={350} duration={700} /></span></h1>
            <p className="sub">Computer Science student and developer building practical, secure technology across software, AI, automation, cybersecurity and embedded systems.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#contact">Discuss a project <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="btn btn-ghost" href="#work">Explore my work</a>
            </div>
            <p className="hero-location">Bengaluru, India <span aria-hidden="true">·</span> Available worldwide</p>
          </div>
        </section>

        <section className="wrap section" id="services">
          <div className="section-heading">
            <h2><Decrypt text="What I can build." /></h2>
            <p>Development and engineering support for startups, businesses and technical teams.</p>
          </div>
          <div className="service-grid">
            {services.map(({ icon: Icon, title, text, tags }) => (
              <article className="service-card" key={title}>
                <Icon size={28} strokeWidth={1.65} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
                <ul className="service-tags">{tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap section" id="work">
          <div className="section-heading">
            <h2><Decrypt text="Selected work" /></h2>
            <p>Commercial software, applied AI, computational design and active security research.</p>
          </div>
          <div className="bento">
            {projects.map(p => (
              <article key={p.slug} className="tile">
                <ProjectArt name={p.art} />
                <div className="tile-body">
                  <p className="mono-label">{p.kind}</p>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <p className="tile-stack">{p.stack.join(' / ')}</p>
                  <a className="case-link" href={`/work/${p.slug}`}>View project <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">: {p.title}</span></a>
                </div>
              </article>
            ))}
          </div>
          <Tilt />
        </section>

        <section className="wrap section" id="experience">
          <h2><Decrypt text="Industry experience." /></h2>
          <article className="experience">
            <div className="experience-icon"><Building2 size={30} strokeWidth={1.6} aria-hidden="true" /></div>
            <div>
              <h3>Mitron Technologies and Innovations</h3>
              <p className="experience-location">Yelahanka, Bengaluru, India</p>
              <p>Practical industry experience alongside my Computer Science studies and technical projects.</p>
            </div>
          </article>
        </section>

        <section className="wrap section" id="research">
          <h2><Decrypt text="What I'm researching" /></h2>
          <ul className="research">
            {research.map(r => (
              <li key={r.title}>
                <span>{r.title}</span>
                <span className={`state state-${r.status.toLowerCase()}`}>{r.status}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap section about" id="about">
          <h2>Learning by building.</h2>
          <div>
            <p>I&apos;m a Computer Science student at <strong>Presidency University, Bengaluru</strong> (2023–2027), with industry experience at Mitron Technologies and Innovations. I enjoy solving practical engineering challenges and building technology that works beyond a demo.</p>
            <p>Open to freelance projects, technical collaborations and global opportunities.</p>
            <dl className="facts">
              <div><dt>Based in</dt><dd>Bengaluru, India</dd></div>
              <div><dt>Studying</dt><dd>Computer Science, 2027</dd></div>
              <div><dt>Availability</dt><dd>Remote projects</dd></div>
            </dl>
          </div>
        </section>

        <section className="wrap section term-section" id="terminal">
          <h2><Decrypt text="Or just ask my terminal." /></h2>
          <Terminal email={EMAIL} github={GITHUB} linkedin={LINKEDIN} />
        </section>

        <section className="marquee" aria-label="Tools and technologies">
          <div className="marquee-track">
            {[0, 1].map(k => (
              <ul key={k} aria-hidden={k === 1 || undefined}>{stack.map(s => <li key={s}>{s}</li>)}</ul>
            ))}
          </div>
        </section>

        <section className="wrap contact" id="contact">
          <h2>Got a hard problem?<br /><span className="hl">Let&apos;s talk.</span></h2>
          <div className="contact-grid">
            <div className="contact-info">
              <p>Have a project, prototype or technical requirement? Share a few details and let&apos;s discuss the next step.</p>
              <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <div className="actions">
                <a className="btn btn-ghost" href={`mailto:${EMAIL}`}><Mail size={17} aria-hidden="true" /> Email me</a>
                <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
                <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              </div>
            </div>
            <ProjectInquiry email={EMAIL} />
          </div>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Gagan Kumar KS</span>
        <a href="#top">Back to top</a>
      </footer>
    </>
  );
}
