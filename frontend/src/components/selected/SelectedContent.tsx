'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { linkedinUrl, resumeUrl } from './SelectedHero';
import skillIcons from '@/data/skill-icons.json';

type Skill = [name: string, icon: string, color: string];
const areas: { label: string; copy: string; skills: Skill[]; related: [string, string][] }[] = [
  { label: 'DevOps & Cloud', copy: 'I automate builds and tests, package services in containers and deploy applications to the cloud.', skills: [['Docker', 'docker', '#2496ed'], ['GitHub Actions', 'githubactions', '#2088ff'], ['Linux', 'linux', '#fcc624'], ['AWS', 'amazonwebservices', '#ff9900'], ['Terraform', 'terraform', '#844fba'], ['Git', 'git', '#f05032'], ['Azure', 'azure', '#0078d4'], ['Bash', 'bash', '#4eaa25'], ['Apache Kafka', 'apachekafka', '#ffffff'], ['Grafana', 'grafana', '#f46800']], related: [['WorkZone', 'WorkZone'], ['docker-devops-practice', 'Docker CI pipeline']] },
  { label: 'ML & MLOps', copy: 'I work on model evaluation and serving. In CardioTrust I compare feature rankings to see when two models give different reasons for a prediction.', skills: [['Python', 'python', '#3776ab'], ['scikit-learn', 'scikitlearn', '#f7931e'], ['SHAP', 'shap', '#ff0051'], ['XGBoost', 'xgboost', '#2f87b8'], ['pandas', 'pandas', '#b7a3f5'], ['Streamlit', 'streamlit', '#ff4b4b'], ['NumPy', 'numpy', '#4dabcf'], ['Matplotlib', 'matplotlib', '#65a9de']], related: [['Heart-Disease-XAI-Research', 'CardioTrust'], ['fyp-prediction-app', 'Risk prediction dashboard']] },
  { label: 'AI Engineering', copy: 'I connect document extraction, retrieval and agent workflows to build multilingual applications.', skills: [['Python', 'python', '#3776ab'], ['CrewAI', 'crewai', '#ff5a50'], ['ChromaDB', 'chromadb', '#ffcf00'], ['OCR', 'ocr', '#b8a2ff'], ['Groq', 'groq', '#f55036'], ['Streamlit', 'streamlit', '#ff4b4b'], ['OpenCV', 'opencv', '#5cce76']], related: [['Heart_Agent_App', 'Lab report interpreter'], ['Resilient-Disaster-Management', 'Edge flood monitoring']] },
  { label: 'Web & Data', copy: 'I build interfaces and APIs and connect them to databases. In Converter, each service gets its own data store.', skills: [['React', 'react', '#61dafb'], ['Next.js', 'nextjs', '#ffffff'], ['Node.js', 'nodejs', '#5fa04e'], ['MySQL', 'mysql', '#4479a1'], ['MongoDB', 'mongodb', '#47a248'], ['PHP', 'php', '#777bb4'], ['JavaScript', 'javascript', '#f7df1e'], ['TypeScript', 'typescript', '#3178c6'], ['HTML5', 'html5', '#e34f26'], ['CSS3', 'css3', '#1572b6'], ['Tailwind CSS', 'tailwindcss', '#38bdf8'], ['Bootstrap', 'bootstrap', '#7952b3']], related: [['converter', 'Converter microservices'], ['wichy-plantation', 'Wichy Plantation']] },
  { label: 'Languages', copy: 'Programming languages from my coursework and development projects.', skills: [['Java', 'java', '#ed8b00'], ['Kotlin', 'kotlin', '#a97bff'], ['C', 'c', '#a8b9cc'], ['C++', 'cplusplus', '#00599c'], ['C#', 'csharp', '#a179dc']], related: [['simple_biller', 'Simple biller'], ['converter', 'Converter microservices']] },
  { label: 'Tools & Design', copy: 'Tools I use for API testing, interface design, collaboration and deployment.', skills: [['Postman', 'postman', '#ff6c37'], ['Figma', 'figma', '#f24e1e'], ['GitHub', 'github', '#ffffff'], ['Vercel', 'vercel', '#ffffff']], related: [['myportfolio', 'AJ Live'], ['WorkZone', 'WorkZone']] },
];

function BrandIcon({ name, icon, color }: { name: string; icon: string; color: string }) {
  const [failed, setFailed] = useState(false);
  const asset = (skillIcons as Record<string, string>)[icon];
  const lightTile = ['amazonwebservices', 'apachekafka', 'pandas', 'bash', 'github', 'vercel'].includes(icon);
  return <i aria-hidden="true" className={'type skill-icon' + (lightTile ? ' skill-icon-light' : '')} style={{ color, borderColor: color + '66' }}>{asset && !failed ? <Image unoptimized src={asset} alt="" width={38} height={38} onError={() => setFailed(true)} /> : <span className="skill-wordmark">{name}</span>}</i>;
}

export function SelectedStack() {
  return <div className="stack"><div className="wrap stackrow" aria-label="Tools I use"><span><i aria-hidden="true">&#xe9c3;</i>Docker</span><span><i aria-hidden="true">&#xed6b;</i>GitHub Actions</span><span><i aria-hidden="true">&#xeac9;</i>Linux</span><span><i aria-hidden="true">&#xeb9c;</i>Python</span><span><i aria-hidden="true">&#xec29;</i>Streamlit</span><span><i aria-hidden="true">&#xec7d;</i>Vercel</span></div></div>;
}

export function SelectedSkills() {
  const [active, setActive] = useState(0);
  const area = areas[active];
  return <section id="skills" className="wrap block"><h2>Skills<span>.</span></h2><div className="explore"><div id="areas" role="group" aria-label="Explore skills by discipline">{areas.map((item, index) => <button key={item.label} aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}</div><div id="map" aria-live="polite"><div className="skillset">{area.skills.map(([name, icon, color]) => <div key={name}><BrandIcon name={name} icon={icon} color={color} />{name}</div>)}</div><p>{area.copy}</p><div className="proof"><span>Related work</span>{area.related.map(([slug, name]) => <Link className="textlink" href={`/projects/${slug}`} key={slug}>{name}</Link>)}</div></div></div></section>;
}

const credentials = [
  { name: 'Linux Unhatched', issuer: 'Cisco Networking Academy', type: 'Digital badge', image: '/credentials/linux-unhatched.png', url: 'https://www.credly.com/badges/f513460e-5408-4ab2-bb13-bdaa31b90791/public_url', link: 'View on Credly' },
  { name: 'Red Hat System Administration I', issuer: 'Red Hat', type: 'Course', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redhat/redhat-original.svg' },
  { name: 'Python for Beginners', issuer: 'University of Moratuwa', type: 'Course', image: skillIcons.python },
  { name: 'The Hackers’ Blueprint', issuer: 'Horizon Campus', type: 'Participation certificate' },
  { name: 'Terminaled', issuer: 'TryHackMe', type: 'Digital badge', image: '/credentials/terminaled.png', url: 'https://tryhackme.com/anjanamadhushanilankoon/badges/terminaled', link: 'View badge' },
  { name: 'Security Awareness', issuer: 'TryHackMe', type: 'Digital badge', image: '/credentials/security-awareness.png', url: 'https://tryhackme.com/anjanamadhushanilankoon/badges/security-awareness', link: 'View badge' },
];

export function SelectedCertificates() {
  return <section className="wrap block" id="certificates"><div className="sectionhead"><h2>Certificates &amp; training<span>.</span></h2><a className="textlink" href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></div><div className="credentials">{credentials.map(item => <article key={item.name}><i aria-hidden="true" className="type">{item.image ? <Image src={item.image} width={40} height={40} alt="" unoptimized loading="lazy" /> : '</>'}</i><div><h3>{item.name}</h3><p>{item.issuer}</p></div><small>{item.type}</small>{item.url && <a className="textlink" href={item.url} target="_blank" rel="noopener noreferrer">{item.link}</a>}</article>)}</div></section>;
}

export function SelectedAbout() {
  return <section id="about" className="wrap block about"><div><h2>About me<span>.</span></h2><div className="brand"><Image alt="" src="/selected-design/signature.png" width={500} height={500} /></div></div><div><p>I build web applications, deployment pipelines and AI tools. My work connects development, cloud infrastructure and machine learning.</p><p>Now I’m exploring a question that connects DevOps and machine learning. How do we decide when a model is ready to deploy?</p><p>I’m looking for an internship in DevOps, MLOps or AI engineering.</p><div className="links"><a className="textlink" href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a><a className="textlink resume-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">View resume</a></div></div></section>;
}

export function SelectedFooter() {
  return <footer className="wrap"><span>Anjana Madhushan</span><Link href="/#top">Back to top</Link></footer>;
}
