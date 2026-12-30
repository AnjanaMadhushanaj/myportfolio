'use client';

import { useEffect, useId, useRef } from 'react';

export default function AnimatedMascot() {
  const id = useId();
  const mascot = useRef<SVGSVGElement>(null);
  const hand = useRef<SVGGElement>(null);
  const head = useRef<SVGGElement>(null);
  const eyes = useRef<SVGGElement>(null);

  useEffect(() => {
    const element = mascot.current;
    if (!element) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = matchMedia('(any-hover: hover) and (any-pointer: fine)');
    let visible = false;
    let waved = false;
    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    function update() {
      frame = 0;
      x += (targetX - x) * 0.17;
      y += (targetY - y) * 0.17;
      head.current?.setAttribute('transform', `translate(${x * 8} ${y * 5}) rotate(${x * 3.4},650,782)`);
      eyes.current?.setAttribute('transform', `translate(${x * 7} ${y * 4})`);
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.01) schedule();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function reset() {
      targetX = 0;
      targetY = 0;
      schedule();
    }

    function follow(event: PointerEvent) {
      if (!element || !visible || reducedMotion.matches || !mouse.matches || event.pointerType !== 'mouse') return;
      const bounds = element.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, (event.clientX - bounds.left - bounds.width * 0.52) / 240));
      targetY = Math.max(-1, Math.min(1, (event.clientY - bounds.top - bounds.height * 0.35) / 190));
      schedule();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      if (!visible) {
        reset();
        return;
      }
      if (!waved && !reducedMotion.matches) {
        waved = true;
        hand.current?.classList.add('aj-wave');
      }
    }, { threshold: 0.25 });

    observer.observe(element);
    window.addEventListener('pointermove', follow, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    reducedMotion.addEventListener('change', reset);
    window.addEventListener('blur', reset);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', reset);
      reducedMotion.removeEventListener('change', reset);
      window.removeEventListener('blur', reset);
    };
  }, []);

  return (
    <svg ref={mascot} className="aj-mascot" viewBox="0 0 1254 1254" role="img" aria-labelledby={`${id}-title`}>
      <title id={`${id}-title`}>AJ waving behind a purple laptop</title>
      <defs>
        <image id={`${id}-art`} href="/selected-design/aj.png" width="1254" height="1254" />
        <clipPath id={`${id}-body`}>
          <path d="M0 852 L167 852 L335 811 L390 775 L547 775 Q646 795 756 758 L1254 741 V1254 H0Z" />
        </clipPath>
        <clipPath id={`${id}-head`}>
          <path d="M270 0 H1030 V740 L767 790 Q648 818 532 794 L391 778 L365 662 L379 605 L270 532Z" />
        </clipPath>
        <clipPath id={`${id}-hand`}>
          <path d="M0 520 H306 L379 635 L373 750 L343 805 L333 837 L174 885 L0 852Z" />
        </clipPath>
        <radialGradient id={`${id}-eye-fade`}>
          <stop offset="0.68" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-eye-mask`} maskUnits="userSpaceOnUse" x="0" y="0" width="1254" height="1254">
          <ellipse cx="540" cy="442" rx="62" ry="27" fill={`url(#${id}-eye-fade)`} />
          <ellipse cx="752" cy="432" rx="66" ry="29" fill={`url(#${id}-eye-fade)`} />
        </mask>
      </defs>
      <use href={`#${id}-art`} clipPath={`url(#${id}-body)`} />
      <g ref={head} clipPath={`url(#${id}-head)`}>
        <use href={`#${id}-art`} />
        <g mask={`url(#${id}-eye-mask)`}>
          <g ref={eyes}><use href={`#${id}-art`} /></g>
        </g>
      </g>
      <g ref={hand} className="aj-hand">
        <use href={`#${id}-art`} clipPath={`url(#${id}-hand)`} />
      </g>
    </svg>
  );
}
