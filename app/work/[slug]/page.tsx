import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import ProjectArt from '@/components/project-art';
import { projects } from '@/components/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} | Gagan Kumar KS`,
    description: project.text,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: project.title, description: project.text, url: `/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="nav case-nav">
        <a className="logo" href="/">&gt; gagan_kumar_ks</a>
        <a className="nav-cta" href="/#contact">Discuss a project</a>
      </header>
      <main className="wrap case-page" id="main">
        <a className="back-link" href="/#work"><ArrowLeft size={17} aria-hidden="true" /> All work</a>
        <div className="case-intro">
          <p className="mono-label">{project.kind}</p>
          <h1>{project.title}</h1>
          <p>{project.text}</p>
          <ul className="service-tags">{project.stack.map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div className="case-art"><ProjectArt name={project.art} /></div>
        <div className="case-content">
          <section><h2>Problem</h2><p>{project.problem}</p></section>
          <section><h2>Technical approach</h2><p>{project.approach}</p></section>
          <section><h2>Project scope</h2><ul className="case-scope">{project.scope.map(item => <li key={item}>{item}</li>)}</ul></section>
          <section><h2>Status & evidence</h2><p>{project.status}</p>
            {project.href && <a className="case-link" href={project.href} target="_blank" rel="noreferrer">View repository <ArrowUpRight size={17} aria-hidden="true" /></a>}
          </section>
        </div>
        <div className="case-contact">
          <h2>Have a similar project?</h2>
          <a className="btn btn-primary" href="/#contact">Discuss a project <ArrowRight size={18} aria-hidden="true" /></a>
        </div>
      </main>
      <footer className="wrap footer"><span>© {new Date().getFullYear()} Gagan Kumar KS</span><a href="/#work">Back to work</a></footer>
    </>
  );
}
