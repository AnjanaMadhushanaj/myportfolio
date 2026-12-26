'use client';

import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Github, Linkedin, MapPin } from 'lucide-react';
import { useCMSStore } from '@/store/useCMSStore';
import type { HeroData } from '@/types/cms';
import Editable from '@/components/ui/Editable';
import NetworkBackground from './NetworkBackground';

export default function PortfolioHero({ hero, projectCount }: { hero: HeroData; projectCount: number }) {
  const data = useCMSStore(state => state.hero) || hero;
  return <section id="home" className="portfolio-hero">
    <NetworkBackground />
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-layout">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> BUILDING. AUTOMATING. EXPLORING.</div>
        <p className="hero-intro">Hey, I&apos;m AJ <span className="intro-line" /></p>
        <Editable path="hero.name"><h1>{data.name.split(' ')[0]}<br /><span>{data.name.split(' ').slice(1).join(' ')}<span className="hero-period">.</span></span></h1></Editable>
        <div className="hero-role"><span>&lt;/&gt;</span> DevOps <i>/</i> MLOps <i>/</i> AI Engineering</div>
        <p className="hero-description">Turning ideas into applications. Connecting code, cloud and intelligence to build things that make a difference.</p>
        <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={18} /></a><a className="button-secondary" href="#contact">Let&apos;s connect</a></div>
        <div className="hero-social"><a href="https://github.com/AnjanaMadhushanaj" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://www.linkedin.com/in/anjana-bandara-ilankoon-b6685a2bb" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><span /><p><MapPin size={13} /> Based in Sri Lanka</p></div>
      </div>
      <div className="hero-visual">
        <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
        <div className="orbit-label">CODE · CLOUD · CONTINUOUS LEARNING</div>
        <div className="portrait-frame"><Editable path="hero.profileImageUrl" type="image"><Image src={data.profileImageUrl || '/pro1.png'} alt={data.name} width={520} height={620} priority unoptimized className="hero-portrait" /></Editable><div className="portrait-caption"><span className="status-dot" /> ALWAYS IN BUILD MODE</div></div>
        <div className="floating-note note-top"><span className="terminal-dots"><i /><i /><i /></span><code>while (curious) &#123;<br /><span> &nbsp;learn(); build(); repeat();</span><br />&#125;</code></div>
        <div className="floating-note note-bottom"><div className="note-icon">↗</div><div><strong>{projectCount} public projects</strong><span>A little curiosity. A lot of commits.</span></div></div>
        <span className="visual-coordinate">6.9271° N / 79.8612° E</span>
      </div>
    </div>
    <div className="hero-bottom"><a href="#about"><ArrowDown size={14} /> SCROLL TO EXPLORE</a><span>FROM LOCALHOST TO WHAT&apos;S NEXT <span className="tiny-star">✳</span></span></div>
  </section>;
}
