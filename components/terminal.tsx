'use client';

import { useEffect, useRef, useState } from 'react';

type Line = { kind: 'in' | 'out'; text: string };
type Links = { email: string; github: string; linkedin: string };

const HINTS = ['whoami', 'projects', 'research', 'stack', 'contact', 'sudo hire-me'];

function respond(cmd: string, l: Links): string[] | 'clear' {
  switch (cmd) {
    case 'help': return ['Commands: ' + [...HINTS, 'ls', 'clear'].join(', ')];
    case 'whoami': return ['Gagan Kumar KS', 'CS undergrad at Presidency University, Bengaluru (2023-2027).', 'Software, applied AI and security. Currently deep in post-quantum crypto.'];
    case 'projects': return [
      '[research]  Post-quantum sessions for edge devices',
      '[client]    Geospatial evidence & traceability',
      '[ai]        Multimodal video intelligence  ->  github.com/gaganmitron/aikyam-auto-editor',
      '[design]    Textile pattern preservation'
    ];
    case 'research': return ['* Post-quantum cryptography    [active]', '* AI for real-world systems    [ongoing]', '* Security at the edge         [exploring]'];
    case 'stack': return ['TypeScript Python Java Kotlin PHP', 'React Laravel PostgreSQL Redis Linux', 'Whisper CV LLM-agents Tamarin ProVerif'];
    case 'contact': return [`email     ${l.email}`, `github    ${l.github}`, `linkedin  ${l.linkedin}`];
    case 'sudo hire-me': return ['[sudo] password for recruiter: ********', 'Access granted. Opening your mail client...'];
    case 'sudo': return ['usage: sudo hire-me'];
    case 'ls': return ['about.txt  projects/  research/  secrets.enc'];
    case 'cat secrets.enc': return ['Nice try. This one is post-quantum encrypted.'];
    case 'clear': return 'clear';
    case '': return [];
    default: return [`command not found: ${cmd}. Type 'help'.`];
  }
}

export default function Terminal(links: Links) {
  const [lines, setLines] = useState<Line[]>([{ kind: 'out', text: "Welcome. Type 'help' or tap a command below." }]);
  const [value, setValue] = useState('');
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => { body.current?.scrollTo({ top: body.current.scrollHeight }); }, [lines]);

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    const out = respond(cmd, links);
    if (out === 'clear') return setLines([]);
    setLines(prev => [...prev, { kind: 'in', text: raw }, ...out.map(text => ({ kind: 'out' as const, text }))]);
    if (cmd === 'sudo hire-me') setTimeout(() => { window.location.href = `mailto:${links.email}?subject=Let's work together`; }, 900);
  }

  return (
    <div className="term" onClick={() => document.getElementById('term-input')?.focus()}>
      <div className="term-bar" aria-hidden="true"><i /><i /><i /><span>guest@gagan-kumar-ks: ~</span></div>
      <div className="term-body" ref={body} aria-live="polite">
        {lines.map((l, i) => (
          <p key={i} className={l.kind}>{l.kind === 'in' && <span className="prompt">$ </span>}{l.text}</p>
        ))}
        <form onSubmit={e => { e.preventDefault(); run(value); setValue(''); }}>
          <label htmlFor="term-input" className="prompt">$&nbsp;</label>
          <input id="term-input" value={value} onChange={e => setValue(e.target.value)} autoComplete="off" spellCheck={false} aria-label="Terminal command" />
        </form>
      </div>
      <div className="term-hints">
        {HINTS.map(h => <button key={h} type="button" onClick={e => { e.stopPropagation(); run(h); }}>{h}</button>)}
      </div>
    </div>
  );
}
