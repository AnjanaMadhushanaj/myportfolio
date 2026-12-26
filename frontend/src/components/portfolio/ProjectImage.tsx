'use client';

import { useState } from 'react';
import Image from 'next/image';
export default function ProjectImage({ src, title, language }: { src?: string; title: string; language: string | null }) {
  const [failed, setFailed] = useState(false);
  return <div className="project-image">
    {src && !failed ? <Image src={src} alt={`${title} original project screenshot`} fill unoptimized sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} /> : <p className="screenshot-unavailable">Project screenshot unavailable.</p>}
    <span className="project-image-tag">{language || 'Open source'}</span>
  </div>;
}
