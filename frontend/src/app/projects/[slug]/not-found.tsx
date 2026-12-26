import Link from 'next/link';
import '../../selected-design.css';

export default function ProjectNotFound() {
  return <main className="selected-design"><div className="wrap block selected-detail"><p>404 / PROJECT NOT FOUND</p><h1>Nothing here yet<span>.</span></h1><p>This project may be private, renamed or no longer available.</p><Link href="/#projects" className="button primary" style={{ marginTop: 25, display: 'inline-flex' }}>Back to projects</Link></div></main>;
}
