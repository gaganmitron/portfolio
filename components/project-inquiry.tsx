'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Copy } from 'lucide-react';

const services = ['Software engineering', 'AI & automation', 'Cybersecurity', 'Embedded systems & IoT', 'Other / not sure'];

export default function ProjectInquiry({ email }: { email: string }) {
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState('');

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const reply = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '');
    const budget = String(data.get('budget') || 'Not specified');
    const details = String(data.get('details') || '').trim();
    if (!name || details.length < 10) {
      setDraft('');
      setStatus('Please enter your name and at least 10 characters of project details.');
      return;
    }
    const message = `Hi Gagan,\n\nI'd like to discuss a project.\n\nName: ${name}\nEmail: ${reply}\nService: ${service}\nBudget: ${budget}\n\nProject details:\n${details}\n\nThanks,\n${name}`;
    setDraft(message);
    setStatus('Your inquiry is ready. Open it in your email app or copy the text to send manually.');
  }

  async function copy(text: string, message: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus(message);
    } catch {
      setStatus('Clipboard access is unavailable. You can select and copy the email address or inquiry text manually.');
    }
  }

  return (
    <form className="inquiry" onSubmit={prepare} onChange={() => { if (draft) { setDraft(''); setStatus(''); } }}>
      <h3>Project inquiry</h3>
      <div className="inquiry-row">
        <div><label htmlFor="inquiry-name">Your name</label><input id="inquiry-name" name="name" autoComplete="name" required maxLength={100} placeholder="Name" /></div>
        <div><label htmlFor="inquiry-email">Email address</label><input id="inquiry-email" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></div>
      </div>
      <label htmlFor="inquiry-service">Service</label>
      <select id="inquiry-service" name="service" defaultValue="" required>
        <option value="" disabled>Select a service</option>
        {services.map(service => <option key={service}>{service}</option>)}
      </select>
      <label htmlFor="inquiry-budget">Estimated budget (optional)</label>
      <select id="inquiry-budget" name="budget" defaultValue="To be discussed">
        {['To be discussed', 'Under $500', '$500–$2,000', '$2,000–$5,000', '$5,000+'].map(budget => <option key={budget}>{budget}</option>)}
      </select>
      <label htmlFor="inquiry-details">Project details</label>
      <textarea id="inquiry-details" name="details" required minLength={10} maxLength={2000} rows={4} placeholder="What would you like to build?" />
      <button className="btn btn-primary" type="submit">Prepare inquiry <ArrowUpRight size={17} aria-hidden="true" /></button>
      <p className="inquiry-note">This prepares an email for you to send; no details are submitted to a server.</p>
      {draft && (
        <div className="inquiry-result">
          <label htmlFor="inquiry-draft">Your email draft</label>
          <textarea id="inquiry-draft" readOnly value={draft} rows={6} />
          <div className="actions">
            <a className="btn btn-primary" href={`mailto:${email}?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent(draft)}`}>Open email draft</a>
            <button type="button" className="btn btn-ghost" onClick={() => copy(draft, 'Inquiry copied. Paste it into your email app.')}><Copy size={15} aria-hidden="true" /> Copy inquiry</button>
          </div>
        </div>
      )}
      <button type="button" className="copy-email" onClick={() => copy(email, 'Email address copied.')}><Copy size={15} aria-hidden="true" /> Copy email address</button>
      <p className="inquiry-status" role="status">{status}</p>
    </form>
  );
}
