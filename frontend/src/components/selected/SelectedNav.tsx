'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CONTACT_MAILTO } from '@/lib/contact';

const sections = [['Home', 'top'], ['Projects', 'projects'], ['Skills', 'skills'], ['Certificates', 'certificates'], ['About', 'about']];

export default function SelectedNav({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  const [stuck, setStuck] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      const total = document.documentElement.scrollHeight - innerHeight;
      setStuck(scrollY > 25);
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollY / Math.max(1, total)))})`;
      if (home) {
        const reached = sections.filter(([, id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < Math.max(120, innerHeight * .34));
        setActive(scrollY >= total - 3 ? 'about' : reached.at(-1)?.[1] || 'top');
      }
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const outside = (event: PointerEvent) => { if (!headerRef.current?.contains(event.target as Node)) setOpen(false); };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
      document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape);
    };
  }, [home]);

  return <header ref={headerRef} className={stuck ? 'stuck' : ''}>
    <div className="wrap nav">
      <Link className="brand" href="/#top" aria-label="Anjana Madhushan home"><Image src="/selected-design/signature.png" width={500} height={500} alt="AJ Ilankoon" /></Link>
      <nav aria-label="Main navigation" id="menu" className={open ? 'open' : ''}>
        {sections.map(([label, id]) => <Link key={id} href={home ? `#${id}` : `/#${id}`} onClick={() => setOpen(false)} aria-current={home && active === id ? 'location' : undefined}>{label}</Link>)}
      </nav>
      <a className="contact" href={CONTACT_MAILTO} aria-label="Let's talk by email"><span className="mail" aria-hidden="true" />Let&apos;s talk</a>
      <button ref={toggleRef} className="menu" aria-label="Toggle navigation" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><i /><i /></button>
    </div><div className="progress" ref={progressRef} />
  </header>;
}
