import Image from 'next/image';
import Link from 'next/link';
import CredentialArtwork from './CredentialArtwork';
import { ArrowUpRight, ArrowRight, Cloud, Code2, Cpu, GitBranch, MapPin, Terminal } from 'lucide-react';
import type { AboutData, SkillsData } from '@/types/cms';
import { credentials } from '@/data/credentials';

const focuses = [
  { icon: Cloud, name: 'DevOps', detail: 'Automating the path from development to deployment.', tags: 'Containers / CI/CD / Linux', className: 'focus-cloud' },
  { icon: Cpu, name: 'MLOps & AI', detail: 'Exploring how intelligent systems become useful applications.', tags: 'Python / ML / Agentic AI', className: 'focus-ai' },
  { icon: Code2, name: 'Full-stack', detail: 'Building thoughtful interfaces and the systems behind them.', tags: 'React / Next.js / Node.js', className: 'focus-code' },
];

export function AboutSection({ about }: { about: AboutData }) {
  return <section id="about" className="portfolio-section">
    <div className="section-label"><span>01 / A LITTLE ABOUT ME</span><span className="section-line" /></div>
    <div className="about-layout"><div><h2>Curiosity is<br />my starting point<span className="accent">.</span></h2><div className="about-location"><MapPin size={14} /> Sri Lanka <span>·</span> IT Undergraduate</div></div><div className="about-copy"><p>I&apos;m Anjana, a developer who enjoys understanding how things work — and finding a better way to build them.</p><p>My work brings together full-stack development, DevOps and a growing interest in machine learning operations. From the first line of code to a running application, I enjoy connecting the pieces.</p><div className="currently"><span className="status-dot" /><span>Currently exploring <strong>{about.currentFocus || 'cloud infrastructure, containerization and AI workflows'}</strong></span></div></div></div>
    <div className="focus-grid">{focuses.map(({ icon: Icon, name, detail, tags, className }, i) => <article key={name} className={`focus-card ${className}`}><div className="focus-top"><Icon size={23} strokeWidth={1.5} /><span>0{i + 1}</span></div><h3>{name}</h3><p>{detail}</p><code>{tags}</code></article>)}</div>
  </section>;
}

const colors: Record<string, string> = { JavaScript: '#f7df1e', TypeScript: '#3178c6', Python: '#3776ab', Java: '#ed8b00', 'C#': '#a179dc', 'C++': '#00599c', React: '#61dafb', 'Next.js': '#ffffff', 'Tailwind CSS': '#38bdf8', HTML5: '#e34f26', CSS3: '#1572b6', Bootstrap: '#7952b3', 'Node.js': '#5fa04e', PHP: '#777bb4', MySQL: '#4479a1', C: '#a8b9cc', Docker: '#2496ed', Git: '#f05032', Linux: '#fcc624', Figma: '#f24e1e', Postman: '#ff6c37' };
export function SkillsSection({ skills }: { skills: SkillsData }) {
  return <section id="skills" className="portfolio-section">
    <div className="section-label"><span>03 / MY TOOLKIT</span><span className="section-line" /></div>
    <div className="section-heading"><div><h2>The tools behind the work<span className="accent">.</span></h2><p>A growing stack. A constant appetite to learn.</p></div><Terminal className="section-decoration" size={33} strokeWidth={1} /></div>
    <div className="skills-grid">{skills.categories.map((category, index) => <article key={category.id} className="skill-category"><div className="skill-category-title"><span>0{index + 1}</span><h3>{category.label}</h3></div><div className="skill-badges">{category.items.map(skill => <div key={skill.name} className="skill-brand-badge" style={{ '--brand': colors[skill.name] || '#bda2ff' } as React.CSSProperties}><Image unoptimized src={skill.icon} alt="" width={25} height={25} loading="lazy" /><span>{skill.name}</span></div>)}</div></article>)}</div>
    <div className="toolkit-footer"><GitBranch size={15} /><span>Always learning. Always adding to the toolkit.</span><span className="accent">git commit -m &quot;keep growing&quot;</span></div>
  </section>;
}

export function CredentialsSection() {
  return <section id="credentials" className="portfolio-section">
    <div className="section-label"><span>04 / LEARNING IN PUBLIC</span><span className="section-line" /></div>
    <div className="section-heading"><div><h2>Small steps. Real progress<span className="accent">.</span></h2><p>Courses and badges along the way.</p></div><a className="text-link" href="https://www.linkedin.com/in/anjana-bandara-ilankoon-b6685a2bb/details/certifications/" target="_blank" rel="noopener noreferrer">Find me on LinkedIn <ArrowUpRight size={16} /></a></div>
    <div className="credentials-grid">{credentials.map(item => <a key={item.name} href={item.url} target="_blank" rel="noopener noreferrer" className="credential-card" style={{ '--brand': item.color } as React.CSSProperties}><div className="credential-top"><CredentialArtwork image={item.image} name={item.name} /><ArrowUpRight size={18} /></div><span className="credential-type">{item.type}</span><h3>{item.name}</h3><p><span className="issuer-dot" />{item.issuer}</p><div className="credential-link">View credential <ArrowRight size={13} /></div></a>)}</div>
  </section>;
}

export function ContactSection() {
  return <section id="contact" className="portfolio-section contact-section"><div className="contact-glow" /><div className="eyebrow"><span className="status-dot" /> HAVE SOMETHING IN MIND?</div><h2>Let&apos;s build<br /><span>what&apos;s next.</span><ArrowUpRight className="contact-arrow" strokeWidth={1} /></h2><div className="contact-bottom"><p>A project, an opportunity, or just a good conversation.<br />My inbox is open.</p><a className="button-primary" href="mailto:anjanamadhushanilankoon@gmail.com">Say hello <ArrowUpRight size={17} /></a></div></section>;
}

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><Link href="/#home" className="footer-brand">AJ<span className="accent">.</span></Link><p>© {new Date().getFullYear()} Anjana Madhushan</p><div><a href="https://github.com/AnjanaMadhushanaj" target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/anjana-bandara-ilankoon-b6685a2bb" target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13} /></a><Link href="/#home">Back to top ↑</Link></div></footer>;
}


