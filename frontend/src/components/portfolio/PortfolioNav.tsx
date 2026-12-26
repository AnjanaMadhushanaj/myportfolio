'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = ['About', 'Projects', 'Skills', 'Credentials'];
export default function PortfolioNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const navRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-20% 0px -55% 0px', threshold: 0 });
    ['home', ...links.map(link => link.toLowerCase())].forEach(id => {
      const element = document.getElementById(id); if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); navRef.current?.querySelector<HTMLButtonElement>('.nav-toggle')?.focus(); }
    };
    const outside = (event: PointerEvent) => { if (!navRef.current?.contains(event.target as Node)) setOpen(false); };
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', outside);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', outside); };
  }, [open]);
  return <>
    <a href="#content" className="skip-link">Skip to content</a>
    <header className="portfolio-header" ref={navRef}>
      <Link href="/#home" className="portfolio-brand" aria-label="AJ home"><Image src="/logo.png" alt="AJ" width={52} height={42} /><span>ANJANA<span className="brand-dot">.</span></span></Link>
      <nav className="desktop-links" aria-label="Main navigation">{links.map(link => <a key={link} href={`/#${link.toLowerCase()}`} aria-current={active === link.toLowerCase() ? 'location' : undefined}>{link}</a>)}</nav>
      <Link href="/#contact" className="nav-contact">Let&apos;s talk <ArrowUpRight size={15} /></Link>
      <button className="nav-toggle" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      {open && <nav id="mobile-nav" className="mobile-links" aria-label="Mobile navigation">{[...links, 'Contact'].map(link => <a key={link} href={`/#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}<ArrowUpRight size={16} /></a>)}</nav>}
    </header>
  </>;
}
