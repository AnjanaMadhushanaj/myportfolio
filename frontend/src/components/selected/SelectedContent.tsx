'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { linkedinUrl, resumeUrl } from './SelectedHero';
import skillIcons from '@/data/skill-icons.json';
import learning from '@/data/profile-learning.json';

type Skill = [name: string, icon: string, color: string];
const areas: { label: string; copy: string; skills: Skill[]; related: [string, string][] }[] = [
  { label: 'DevOps & Cloud', copy: 'I automate builds and tests, package services in containers and deploy applications to the cloud.', skills: [['Docker', 'docker', '#2496ed'], ['GitHub Actions', 'githubactions', '#2088ff'], ['Linux', 'linux', '#fcc624'], ['AWS', 'amazonwebservices', '#ff9900'], ['Terraform', 'terraform', '#844fba'], ['Git', 'git', '#f05032'], ['Azure', 'azure', '#0078d4'], ['Bash', 'bash', '#4eaa25'], ['Apache Kafka', 'apachekafka', '#ffffff'], ['Grafana', 'grafana', '#f46800'], ['Nginx', 'nginx', '#009639'], ['Docker Compose', 'docker', '#2496ed']], related: [['WorkZone', 'WorkZone'], ['docker-devops-practice', 'Docker CI pipeline']] },
  { label: 'ML & MLOps', copy: 'I work on model evaluation and serving. In CardioTrust I compare feature rankings to see when two models give different reasons for a prediction.', skills: [['Python', 'python', '#3776ab'], ['scikit-learn', 'scikitlearn', '#f7931e'], ['SHAP', 'shap', '#ff0051'], ['XGBoost', 'xgboost', '#2f87b8'], ['pandas', 'pandas', '#b7a3f5'], ['Streamlit', 'streamlit', '#ff4b4b'], ['NumPy', 'numpy', '#4dabcf'], ['Matplotlib', 'matplotlib', '#65a9de'], ['Plotly', 'plotly', '#7a76ff'], ['Seaborn', 'seaborn', '#78a5c5'], ['ONNX Runtime', 'onnx', '#b8a2ff']], related: [['Heart-Disease-XAI-Research', 'CardioTrust'], ['fyp-prediction-app', 'Risk prediction dashboard']] },
  { label: 'AI Engineering', copy: 'I connect document extraction, retrieval and agent workflows to build multilingual applications.', skills: [['Python', 'python', '#3776ab'], ['CrewAI', 'crewai', '#ff5a50'], ['ChromaDB', 'chromadb', '#ffcf00'], ['OCR', 'ocr', '#b8a2ff'], ['Groq', 'groq', '#f55036'], ['Streamlit', 'streamlit', '#ff4b4b'], ['OpenCV', 'opencv', '#5cce76'], ['LangChain', 'langchain', '#b8d7d1'], ['YOLOv8', 'yolo', '#b8a2ff']], related: [['Heart_Agent_App', 'Lab report interpreter'], ['Resilient-Disaster-Management', 'Edge flood monitoring']] },
  { label: 'Web & Data', copy: 'I work with Java Spring Boot services, Spring Cloud API gateways and React interfaces. CeyGreen combines PostgreSQL, MongoDB, Redis and Firebase; Converter uses separate MongoDB stores behind its gateway. Laravel is also part of my GitHub profile toolkit.', skills: [['Spring Boot', 'spring', '#6db33f'], ['Spring Cloud', 'springcloud', '#6db33f'], ['React', 'react', '#61dafb'], ['Next.js', 'nextjs', '#ffffff'], ['Node.js', 'nodejs', '#5fa04e'], ['Express.js', 'express', '#ffffff'], ['PostgreSQL', 'postgresql', '#4169e1'], ['MySQL', 'mysql', '#4479a1'], ['MongoDB', 'mongodb', '#47a248'], ['Redis', 'redis', '#ff4438'], ['Firebase', 'firebase', '#dd2c00'], ['PHP', 'php', '#777bb4'], ['Laravel', 'laravel', '#ff2d20'], ['JavaScript', 'javascript', '#f7df1e'], ['TypeScript', 'typescript', '#3178c6'], ['HTML5', 'html5', '#e34f26'], ['CSS3', 'css3', '#1572b6'], ['Tailwind CSS', 'tailwindcss', '#38bdf8'], ['Bootstrap', 'bootstrap', '#7952b3']], related: [['CeyGreen', 'CeyGreen services'], ['converter', 'Spring Boot converters'], ['WorkZone', 'MERN job platform']] },
  { label: 'Languages', copy: 'Programming languages from my coursework and development projects.', skills: [['Java', 'java', '#ed8b00'], ['Kotlin', 'kotlin', '#a97bff'], ['C', 'c', '#a8b9cc'], ['C++', 'cplusplus', '#00599c'], ['C#', 'csharp', '#a179dc']], related: [['simple_biller', 'Simple biller'], ['converter', 'Converter microservices']] },
  { label: 'Tools & Design', copy: 'My project tooling includes Maven builds, JUnit and Testcontainers tests, Vite frontend builds, API testing and interface design.', skills: [['Maven', 'maven', '#c71a36'], ['JUnit', 'junit', '#25a162'], ['Testcontainers', 'testcontainers', '#29b6f6'], ['Vite', 'vitejs', '#646cff'], ['Postman', 'postman', '#ff6c37'], ['Figma', 'figma', '#f24e1e'], ['GitHub', 'github', '#ffffff'], ['Vercel', 'vercel', '#ffffff']], related: [['CeyGreen', 'Builds and integration tests'], ['WorkZone', 'CI and deployments']] },
  { label: 'Security Foundations', copy: 'Hands-on TryHackMe learning in Linux and Windows fundamentals, networking, log and traffic analysis, web security and digital forensics. These are completed labs and learning topics.', skills: [['Linux', 'linux', '#fcc624'], ['Windows', 'windows11', '#0078d4'], ['Networking', 'networking', '#b8a2ff'], ['Log analysis', 'logs', '#b8a2ff'], ['Web security', 'websecurity', '#b8a2ff'], ['Digital forensics', 'forensics', '#b8a2ff']], related: [] },
];

function BrandIcon({ name, icon, color }: { name: string; icon: string; color: string }) {
  const [failed, setFailed] = useState(false);
  const asset = (skillIcons as Record<string, string>)[icon];
  const lightTile = ['amazonwebservices', 'apachekafka', 'pandas', 'bash', 'github', 'vercel', 'express'].includes(icon);
  return <i aria-hidden="true" className={'type skill-icon' + (lightTile ? ' skill-icon-light' : '')} style={{ color, borderColor: color + '66' }}>{asset && !failed ? <Image unoptimized src={asset} alt="" width={38} height={38} onError={() => setFailed(true)} /> : <span className="skill-wordmark">{name}</span>}</i>;
}

export function SelectedStack() {
  const tools = [
    { name: 'Docker', icon: 'docker', color: '#2496ed' },
    { name: 'Linux', icon: 'linux', color: '#fcc624' },
    { name: 'GitHub Actions', icon: 'githubactions', color: '#2088ff' },
    { name: 'Streamlit', icon: 'streamlit', color: '#ff4b4b' },
    { name: 'Python', icon: 'python', color: '#3776ab' },
    { name: 'Vercel', icon: 'vercel', color: '#ffffff' },
  ];
  return <div className="stack"><div className="wrap stackrow" aria-label="Tools I use">{tools.map(tool => <span key={tool.icon} style={{ color: tool.color }}><Image unoptimized src={skillIcons[tool.icon as keyof typeof skillIcons]} width={34} height={34} alt="" aria-hidden="true" />{tool.name}</span>)}</div></div>;
}

export function SelectedSkills() {
  const [active, setActive] = useState(0);
  const area = areas[active];
  return <section id="skills" className="wrap block"><h2>Skills<span>.</span></h2><div className="explore"><div id="areas" role="group" aria-label="Explore skills by discipline">{areas.map((item, index) => <button key={item.label} aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>)}</div><div id="map" aria-live="polite"><div className="skillset">{area.skills.map(([name, icon, color]) => <div key={name}><BrandIcon name={name} icon={icon} color={color} />{name}</div>)}</div><p>{area.copy}</p><div className="proof"><span>Related work</span>{area.related.map(([slug, name]) => <Link className="textlink" href={`/projects/${slug}`} key={slug}>{name}</Link>)}{active === areas.length - 1 && <a className="textlink" href={learning.profile} target="_blank" rel="noopener noreferrer">TryHackMe learning profile</a>}</div></div></div></section>;
}

const credentials = [
  { name: 'Linux Unhatched', issuer: 'Cisco Networking Academy', type: 'Digital badge', image: '/credentials/linux-unhatched.png', url: 'https://www.credly.com/badges/f513460e-5408-4ab2-bb13-bdaa31b90791/public_url', link: 'View on Credly' },
  { name: 'Red Hat System Administration I', issuer: 'Red Hat', type: 'Course', image: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redhat/redhat-original.svg' },
  { name: 'Python for Beginners', issuer: 'University of Moratuwa', type: 'Course', image: skillIcons.python },
  { name: 'The Hackers’ Blueprint', issuer: 'Horizon Campus', type: 'Participation certificate' },
  { name: 'Terminaled', issuer: 'TryHackMe', type: 'Digital badge', image: '/credentials/terminaled.png', url: 'https://tryhackme.com/anjanamadhushanilankoon/badges/terminaled', link: 'View badge' },
  { name: 'Security Awareness', issuer: 'TryHackMe', type: 'Digital badge', image: '/credentials/security-awareness.png', url: 'https://tryhackme.com/anjanamadhushanilankoon/badges/security-awareness', link: 'View badge' },
  ...learning.badges.map(badge => ({ ...badge, issuer: 'TryHackMe', type: 'Profile badge', url: learning.profile, link: 'View profile' })),
];

export function SelectedCertificates() {
  return <section className="wrap block" id="certificates"><div className="sectionhead"><h2>Certificates &amp; training<span>.</span></h2><a className="textlink" href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn profile</a></div><div className="credentials">{credentials.map(item => <article key={item.name}><i aria-hidden="true" className="type">{item.image ? <Image src={item.image} width={40} height={40} alt="" unoptimized loading="lazy" /> : '</>'}</i><div><h3>{item.name}</h3><p>{item.issuer}</p></div><small>{item.type}</small>{item.url && <a className="textlink" href={item.url} target="_blank" rel="noopener noreferrer">{item.link}</a>}</article>)}</div><div className="learning-record"><div className="sectionhead"><div><h3>Hands-on security learning</h3><p>{learning.rooms.length} completed TryHackMe rooms · checked {learning.checkedLabel}</p></div><a className="textlink" href={learning.profile} target="_blank" rel="noopener noreferrer">View TryHackMe profile</a></div><p>Practice across Linux, Windows, networking, web security, detection and digital forensics.</p><details><summary>Explore all {learning.rooms.length} completed labs</summary><ul>{learning.rooms.map(room => <li key={room.slug}><a href={`https://tryhackme.com/room/${room.slug}`} target="_blank" rel="noopener noreferrer">{room.name}<span aria-hidden="true"> ↗</span></a></li>)}</ul></details><small>Room completions and profile badges are learning achievements. Path certificates are listed separately by the provider.</small></div></section>;
}

export function SelectedAbout() {
  return (
    <section id="about" className="wrap block about">
      <div>
        <h2>About me<span>.</span></h2>
        <p>I build web applications, deployment pipelines and AI tools. My work connects development, cloud infrastructure and machine learning.</p>
        <p>Now I’m exploring a question that connects DevOps and machine learning. How do we decide when a model is ready to deploy?</p>
        <p>I’m looking for an internship in DevOps, MLOps or AI engineering.</p>
        <div className="links">
          <a className="textlink" href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="textlink resume-link" href={resumeUrl} target="_blank" rel="noopener noreferrer">View resume</a>
        </div>
      </div>
      <Image
        className="aj-mascot"
        alt="AJ waving behind a purple laptop"
        src="/selected-design/aj.png"
        width={1254}
        height={1254}
        sizes="(max-width: 450px) 89vw, (max-width: 850px) 400px, 480px"
      />
    </section>
  );
}

export function SelectedFooter() {
  return <footer className="wrap"><span>Anjana Madhushan</span><Link href="/#top">Back to top</Link></footer>;
}
