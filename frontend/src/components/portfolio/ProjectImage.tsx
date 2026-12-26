'use client';

import { useState } from 'react';
import { Code2, ArrowUpRight } from 'lucide-react';
export default function ProjectImage({ src, title, language }: { src?: string; title: string; language: string | null }) {
  const [failed, setFailed] = useState(false);
  return <div className="project-image">
    {src && !failed ? <img src={src} alt={`${title} project preview`} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} /> : <div className="project-placeholder"><Code2 size={35} strokeWidth={1} /><span>{title}</span><code>{language || 'Source code'} / open source</code></div>}
    <span className="project-image-tag">{language || 'Open source'}</span><span className="project-open-icon"><ArrowUpRight size={20} /></span>
  </div>;
}
