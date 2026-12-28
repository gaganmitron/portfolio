// Explanatory drawings, one per project. Not screenshots: each is captioned "Illustration" on the page.
const LIME = '#d4ff3f', DIM = '#3a4038', TEXT = '#a3aaa1', PANEL = '#121412';

const label = { fill: TEXT, fontSize: 11, fontFamily: 'var(--mono)' } as const;
const mid = { ...label, textAnchor: 'middle' } as const;

function Handshake() {
  return (
    <>
      {[30, 280].map(x => (
        <g key={x}>
          {[0, 1, 2, 3].map(i => <path key={i} d={`M${x - 8} ${70 + i * 16}h106`} stroke={DIM} strokeWidth="2" />)}
          <rect x={x} y="55" width="90" height="78" rx="8" fill={PANEL} stroke={LIME} strokeOpacity=".6" />
        </g>
      ))}
      <text x="75" y="98" {...mid}>Edge device</text>
      <text x="325" y="98" {...mid}>Server</text>
      <g stroke={LIME} strokeWidth="1.5" fill="none">
        <path d="M136 76H264M258 71l6 5-6 5" />
        <path d="M264 114H136M142 109l-6 5 6 5" />
      </g>
      <text x="200" y="67" {...mid}>public key</text>
      <text x="200" y="105" {...mid}>ciphertext</text>
      <path d="M75 133V164H325V133" stroke={LIME} strokeDasharray="4 4" fill="none" />
      <rect x="140" y="152" width="120" height="24" rx="12" fill={LIME} />
      <text x="200" y="168" {...mid} fill="#0a0b0a">shared secret</text>
    </>
  );
}

function Trace() {
  const stops = [[45, 145], [95, 85], [150, 120], [195, 55]];
  return (
    <>
      <g stroke={DIM} fill="none">
        {[20, 38, 56, 74, 92].map(r => <ellipse key={r} cx="115" cy="104" rx={r * 1.15} ry={r * 0.8} transform="rotate(-18 115 104)" />)}
      </g>
      <polyline points={stops.map(p => p.join()).join(' ')} fill="none" stroke={LIME} strokeWidth="1.5" strokeDasharray="5 4" />
      {stops.map(([x, y]) => (
        <g key={x}><circle cx={x} cy={y} r="9" fill={LIME} fillOpacity=".18" /><circle cx={x} cy={y} r="4" fill={LIME} /></g>
      ))}
      <path d="M204 55H245" stroke={LIME} strokeOpacity=".6" />
      <rect x="245" y="36" width="130" height="126" rx="8" fill={PANEL} stroke={DIM} />
      <text x="258" y="58" {...label} fill={LIME}>Field record</text>
      {['Location', 'Photo', 'Document'].map((t, i) => (
        <g key={t}>
          <path d={`M258 ${70 + i * 30}h104`} stroke={DIM} />
          <text x="258" y={90 + i * 30} {...label}>{t}</text>
          <path d={`M348 ${86 + i * 30}l4 4 8-9`} stroke={LIME} strokeWidth="1.5" fill="none" />
        </g>
      ))}
    </>
  );
}

function Video() {
  const picked = [2, 5, 9];
  const panels = ['Transcript', 'Scenes', 'Key moments'];
  return (
    <>
      <text x="20" y="24" {...label}>Long recording</text>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={20 + i * 30} y="34" width="27" height="28" rx="3" fill={picked.includes(i) ? LIME : PANEL} stroke={picked.includes(i) ? LIME : DIM} />
      ))}
      {Array.from({ length: 60 }, (_, i) => {
        const h = 3 + Math.round(Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)) * 12);
        return <rect key={i} x={20 + i * 6} y={77 - h / 2} width="2" height={h} fill={DIM} />;
      })}
      {panels.map((t, i) => {
        const x = 20 + i * 124;
        return (
          <g key={t}>
            <path d={`M${x + 55} 88v16M${x + 50} 99l5 5 5-5`} stroke={LIME} strokeWidth="1.5" fill="none" />
            <rect x={x} y="110" width="109" height="76" rx="8" fill={PANEL} stroke={DIM} />
            <text x={x + 12} y="130" {...label} fill={LIME}>{t}</text>
          </g>
        );
      })}
      {[80, 62, 74].map((w, i) => <path key={i} d={`M32 ${144 + i * 13}h${w}`} stroke={DIM} strokeWidth="4" strokeLinecap="round" />)}
      {[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={156 + (i % 3) * 29} y={140 + Math.floor(i / 3) * 20} width="25" height="16" rx="2" fill="none" stroke={DIM} />)}
      {[82, 60, 38].map((w, i) => <path key={i} d={`M282 ${144 + i * 13}h${w}`} stroke={LIME} strokeOpacity={0.9 - i * 0.25} strokeWidth="4" strokeLinecap="round" />)}
    </>
  );
}

function Weave() {
  const n = 13, c = 6;
  return (
    <>
      <rect x="35" y="30" width="130" height="130" rx="8" fill={PANEL} stroke={DIM} />
      <g fill="none" stroke={LIME} strokeWidth="9" strokeLinejoin="round">
        <path d="M100 44Q116 79 151 95Q116 111 100 146Q84 111 49 95Q84 79 100 44Z" strokeOpacity=".45" />
      </g>
      <circle cx="100" cy="95" r="13" fill={LIME} fillOpacity=".8" />
      <path d="M180 95H218M212 90l6 5-6 5" stroke={LIME} strokeWidth="1.5" fill="none" />
      {Array.from({ length: n * n }, (_, i) => {
        const x = i % n, y = Math.floor(i / n), d = Math.abs(x - c) + Math.abs(y - c);
        return <rect key={i} x={235 + x * 10} y={30 + y * 10} width="9" height="9" fill={d <= 1 || d === 5 || d === 6 ? LIME : PANEL} stroke={DIM} strokeWidth=".5" />;
      })}
      <text x="100" y="180" {...mid}>Textile image</text>
      <text x="300" y="180" {...mid}>Loom grid</text>
    </>
  );
}

const ART = {
  lattice: { Draw: Handshake, alt: 'An edge device and a server exchange a public key and a ciphertext to reach a shared secret.' },
  contour: { Draw: Trace, alt: 'Stops on a map joined by a route, linked to a field record with location, photo and document.' },
  frames: { Draw: Video, alt: 'A long recording analysed into a transcript, scenes and key moments.' },
  weave: { Draw: Weave, alt: 'A textile motif converted into a grid pattern for a loom.' }
};
export type ArtName = keyof typeof ART;

export default function ProjectArt({ name }: { name: ArtName }) {
  const { Draw, alt } = ART[name];
  return (
    <div className="tile-art">
      <svg viewBox="0 0 400 200" role="img" aria-label={alt}><Draw /></svg>
      <span>Illustration</span>
    </div>
  );
}
