import { useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import github from 'devicon/icons/github/github-original.svg';
import linkedin from 'devicon/icons/linkedin/linkedin-original.svg';

// Put your number here with country code, digits only, e.g. '919876543210'
const PHONE = '916374830092';

interface Props { gmail: string; linkedinUrl: string; githubUrl: string }

export function ContactSection3D({ gmail, linkedinUrl, githubUrl }: Props) {
  const [note, setNote] = useState('');
  const [f, setF] = useState({ name: '', email: '', message: '' });
  const compose = `https://mail.google.com/mail/?view=cm&fs=1&to=${gmail}`;
  const missing = (e: React.MouseEvent) => {
    if (PHONE) return;
    e.preventDefault();
    setNote('Phone number not added yet.');
  };
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const q = (s: string) => encodeURIComponent(s);
    window.open(`${compose}&su=${q('Portfolio message from ' + f.name)}&body=${q(f.message + '\n\nReply to: ' + f.email)}`, '_blank', 'noopener');
    setNote('Opening Gmail. Press send there.');
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact</h2>
      <div className="glass reach">
        <a href={`tel:+${PHONE}`} onClick={missing}><Phone size={20} /> Call</a>
        <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noreferrer" onClick={missing}><MessageCircle size={20} /> WhatsApp</a>
      </div>
      <form className="glass" onSubmit={send}>
        <input required aria-label="Your name" placeholder="Your name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required type="email" aria-label="Your email" placeholder="Your email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
        <textarea required rows={4} aria-label="Message" placeholder="Message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button type="submit">Send message</button>
      </form>
      <p role="status">{note}</p>
      <div className="socials">
        <a href={compose} target="_blank" rel="noreferrer" aria-label="Gmail"><Mail size={26} /></a>
        <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn"><img src={linkedin} alt="" /></a>
        <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub"><img className="gh" src={github} alt="" /></a>
      </div>
    </section>
  );
}
