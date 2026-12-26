import Link from 'next/link';
import '../../portfolio.css';

export default function ProjectNotFound() {
  return <main className="portfolio"><div className="portfolio-section project-detail"><div className="eyebrow">404 / PROJECT NOT FOUND</div><h1 style={{ marginTop: 25 }}>Nothing here yet<span className="accent">.</span></h1><p className="detail-description">This project may be private, renamed or no longer available.</p><Link href="/#projects" className="button-primary" style={{ marginTop: 25 }}>Back to projects</Link></div></main>;
}
