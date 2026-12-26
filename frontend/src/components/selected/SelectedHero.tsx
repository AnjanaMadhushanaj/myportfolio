'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import { initializePortrait } from './portrait-animation';

export const resumeUrl = 'https://drive.google.com/file/d/1b-XFEBiimfqnxpTfSLUHWVhz7hMgiS_9/view?usp=sharing';
export const linkedinUrl = 'https://www.linkedin.com/in/anjana-madhushan/';

export default function SelectedHero() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cleanup = root.current ? initializePortrait(root.current) : undefined;
    return () => cleanup?.();
  }, []);
  return <div className="front" ref={root}>
    <canvas id="current" aria-hidden="true" />
    <section className="wrap hero" aria-label="Introduction">
      <div className="intro">
        <div className="location mono">Code. Cloud. AI.</div>
        <h1>Anjana<br />Madhushan<span>.</span></h1>
        <p className="roles">DevOps <i /> MLOps <i /> AI Engineering</p>
        <p className="bio">I’m an IT undergraduate building deployment pipelines and AI applications. I study how machine learning models explain their predictions.</p>
        <div className="actions"><a className="button primary" href="#projects">View projects</a><a className="button alt resume-link" href={resumeUrl} target="_blank" rel="noopener noreferrer"><i className="doc" aria-hidden="true" />View resume</a>
          <div className="social"><a aria-label="GitHub" title="GitHub" href="https://github.com/AnjanaMadhushanaj" rel="noopener noreferrer" target="_blank"><i aria-hidden="true">&#xea29;</i></a><a aria-label="LinkedIn" title="LinkedIn" href={linkedinUrl} rel="noopener noreferrer" target="_blank"><i aria-hidden="true">&#xeac7;</i></a></div>
        </div>
      </div>
      <div className="portrait"><canvas id="halo" width={1040} height={960} aria-hidden="true" /><div className="photo"><Image width={2204} height={1952} alt="Anjana Madhushan" src="/selected-design/anjana.webp" priority unoptimized /></div></div>
    </section>
  </div>;
}
