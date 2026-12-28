import type { ArtName } from './project-art';

export type Project = {
  slug: string;
  art: ArtName;
  kind: string;
  title: string;
  text: string;
  stack: string[];
  problem: string;
  approach: string;
  scope: string[];
  status: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: 'geospatial-traceability',
    art: 'contour',
    kind: 'Client work',
    title: 'Geospatial evidence & traceability',
    text: 'Field records, maps and evidence brought together across a distributed supply chain.',
    stack: ['Laravel', 'React', 'TypeScript', 'PostgreSQL'],
    problem: 'Distributed field operations need a consistent way to associate records and evidence with locations throughout a supply chain.',
    approach: 'The project combines a web interface, geospatial context and structured records into a traceability system.',
    scope: ['Field records and evidence', 'Map-based context', 'Supply-chain traceability'],
    status: 'Client project. Implementation details, client data and private source code are not published here.',
  },
  {
    slug: 'multimodal-video-intelligence',
    art: 'frames',
    kind: 'Applied AI',
    title: 'Multimodal video intelligence',
    text: 'Long recordings transformed into structured, searchable signals using speech and visual analysis.',
    stack: ['Python', 'Whisper', 'PySceneDetect', 'Computer vision'],
    problem: 'Finding useful information in lengthy recordings can require manually reviewing the entire video.',
    approach: 'The pipeline combines speech transcription and scene detection with computer vision to structure video content for further analysis.',
    scope: ['Speech transcription', 'Scene detection', 'Structured video analysis'],
    status: 'Applied AI project. Explore the repository for implementation details.',
    href: 'https://github.com/gaganmitron/aikyam-auto-editor',
  },
  {
    slug: 'textile-pattern-preservation',
    art: 'weave',
    kind: 'Computational design',
    title: 'Textile pattern preservation',
    text: 'Textile images converted into loom-ready patterns while preserving their visual character.',
    stack: ['Python', 'Image processing', 'Geometry'],
    problem: 'Digitizing a textile design requires preserving its core pattern while translating it into a format suitable for production workflows.',
    approach: 'Image processing and geometric techniques are used to represent textile patterns in a structured form.',
    scope: ['Textile image analysis', 'Pattern representation', 'Loom-ready output'],
    status: 'Computational design project. Visual examples can be added when they are available for public sharing.',
  },
  {
    slug: 'post-quantum-edge-security',
    art: 'lattice',
    kind: 'Research / in progress',
    title: 'Post-quantum sessions for edge devices',
    text: 'Researching efficient, verifiable post-quantum handshakes for constrained AIoT hardware.',
    stack: ['PQC', 'Tamarin', 'ProVerif', 'Raspberry Pi'],
    problem: 'Resource-constrained connected devices need secure sessions that can account for emerging cryptographic threats.',
    approach: 'The research explores post-quantum session establishment for AIoT hardware, with formal verification tools and Raspberry Pi as part of the research scope.',
    scope: ['Post-quantum handshakes', 'Formal verification', 'Constrained edge devices'],
    status: 'Research in progress. Performance and verification results are not yet published on this portfolio.',
  },
];
