import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import Decrypt from './decrypt';
import Lattice from './lattice';
import Terminal from './terminal';
import Tilt from './tilt';

const EMAIL = 'gagankumarks788@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/gagankumar-ks81057647/';
const GITHUB = 'https://github.com/gaganmitron';

const projects: { art: string; kind: string; title: string; text: string; stack: string[]; href?: string }[] = [
  { art: 'lattice', kind: 'Research / in progress', title: 'Post-quantum sessions for edge devices', text: 'Fast, verifiable post-quantum handshakes for constrained AIoT hardware.', stack: ['PQC', 'Tamarin', 'ProVerif', 'Raspberry Pi'] },
  { art: 'contour', kind: 'Client work', title: 'Geospatial evidence & traceability', text: 'Field records, maps and evidence tracked across a distributed supply chain.', stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL'] },
  { art: 'frames', kind: 'Applied AI', title: 'Multimodal video intelligence', text: 'Long recordings turned into structured, searchable signals.', stack: ['Python', 'Whisper', 'PySceneDetect', 'CV'], href: `${GITHUB}/aikyam-auto-editor` },
  { art: 'weave', kind: 'Computational design', title: 'Textile pattern preservation', text: 'Textile images converted into loom-ready patterns, character intact.', stack: ['Python', 'Image processing', 'Geometry'] }
];

const research = [
  { title: 'Post-quantum cryptography', status: 'Active' },
  { title: 'AI for real-world systems', status: 'Ongoing' },
  { title: 'Security at the edge', status: 'Exploring' }
];

const stack = ['TypeScript', 'Python', 'React', 'Laravel', 'PostgreSQL', 'Redis', 'Linux', 'Whisper', 'Computer vision', 'LLM agents', 'Tamarin', 'ProVerif', 'Java', 'Kotlin'];

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav">
        <a className="logo" href="#top">&gt; gagan_kumar_ks<span className="caret" /></a>
        <nav aria-label="Main">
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
            <p className="hello">Hi, I&apos;m <strong>Gagan Kumar KS</strong></p>
            <h1 aria-label="I build systems that hold up."><span aria-hidden="true"><Decrypt text="I build systems" duration={1100} /><br /><Decrypt text="that" delay={500} duration={500} /> <span className="hl"><Decrypt text="hold up." delay={700} duration={900} /></span></span></h1>
            <p className="sub">CS undergrad in Bengaluru working on post-quantum security, applied AI and production software.</p>
            <div className="actions">
              <a className="btn btn-primary" href="#work">View work <ArrowRight size={18} /></a>
              <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
            </div>
          </div>
        </section>

        <section className="wrap section" id="work">
          <h2><Decrypt text="Selected work" /></h2>
          <div className="bento">
            {projects.map(p => (
              <article key={p.title} className={`tile reveal art-${p.art}`}>
                <div className="tile-art" aria-hidden="true" />
                <div className="tile-body">
                  <p className="mono-label">{p.kind}</p>
                  <h3>{p.href ? <a className="tile-link" href={p.href} target="_blank" rel="noreferrer">{p.title} <ArrowUpRight size={20} /></a> : p.title}</h3>
                  <p>{p.text}</p>
                  <p className="tile-stack">{p.stack.join(' / ')}</p>
                </div>
              </article>
            ))}
          </div>
          <Tilt />
        </section>

        <section className="wrap section" id="research">
          <h2><Decrypt text="What I'm researching" /></h2>
          <ul className="research">
            {research.map(r => (
              <li key={r.title} className="reveal">
                <span>{r.title}</span>
                <span className={`state state-${r.status.toLowerCase()}`}>{r.status}</span>
              </li>
            ))}
          </ul>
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

        <section className="wrap section about" id="about">
          <h2>Learning by building.</h2>
          <div>
            <p>I&apos;m a Computer Science student at <strong>Presidency University, Bengaluru</strong> (2023-2027). I care about how things work beneath the surface, and about building things that work beyond a demo.</p>
            <dl className="facts">
              <div><dt>Based in</dt><dd>Bengaluru, India</dd></div>
              <div><dt>Studying</dt><dd>Computer Science, 2027</dd></div>
              <div><dt>Focus</dt><dd>PQC, applied AI</dd></div>
            </dl>
          </div>
        </section>

        <section className="wrap contact" id="contact">
          <h2>Got a hard problem?<br /><span className="hl">Let&apos;s talk.</span></h2>
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${EMAIL}`}><Mail size={18} /> Email me</a>
            <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn <ArrowUpRight size={16} /></a>
            <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /> GitHub <ArrowUpRight size={16} /></a>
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
