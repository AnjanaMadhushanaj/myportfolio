'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    let inViewport = true;
    const pointer = { x: -1000, y: -1000 };
    const nodes = Array.from({ length: window.innerWidth < 768 ? 28 : 65 }, (_, i) => ({
      x: ((i * 173 + 67) % 997) / 997, y: ((i * 131 + 97) % 991) / 991,
      vx: Math.sin(i * 2.4) * 0.0001, vy: Math.cos(i * 1.8) * 0.0001,
    }));
    function draw() {
      if (!canvas || !context) return;
      context.clearRect(0, 0, width, height);
      const animate = !paused && !media.matches;
      nodes.forEach((node, index) => {
        if (animate) {
          node.x += node.vx; node.y += node.vy;
          if (node.x < 0 || node.x > 1) node.vx *= -1;
          if (node.y < 0 || node.y > 1) node.vy *= -1;
        }
        const x = node.x * width, y = node.y * height;
        const near = Math.hypot(x - pointer.x, y - pointer.y) < 180;
        context.fillStyle = near ? '#d4c4ff' : '#9581ce';
        context.beginPath(); context.arc(x, y, near ? 2.5 : 1.3, 0, Math.PI * 2); context.fill();
        nodes.slice(index + 1).forEach(other => {
          const distance = Math.hypot(x - other.x * width, y - other.y * height);
          if (distance > 155) return;
          context.strokeStyle = `rgba(168,139,250,${(1 - distance / 155) * (near ? 0.4 : 0.16)})`;
          context.beginPath(); context.moveTo(x, y); context.lineTo(other.x * width, other.y * height); context.stroke();
        });
      });
      if (animate && visible) frame = requestAnimationFrame(draw);
    }
    function restart() { cancelAnimationFrame(frame); draw(); }
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * ratio; canvas.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0); restart();
    };
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
    };
    const leave = () => { pointer.x = -1000; pointer.y = -1000; };
    const visibility = () => { visible = inViewport && !document.hidden; restart(); };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const intersection = new IntersectionObserver(([entry]) => {
      inViewport = entry.isIntersecting; visibility();
    });
    intersection.observe(canvas);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', visibility);
    media.addEventListener('change', restart);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect(); intersection.disconnect();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', visibility);
      media.removeEventListener('change', restart);
    };
  }, [paused]);
  return <>
    <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />
    <button className="motion-control" onClick={() => setPaused(!paused)} aria-label={paused ? 'Play background animation' : 'Pause background animation'}>{paused ? <Play size={12} /> : <Pause size={12} />}<span>{paused ? 'Play motion' : 'Pause motion'}</span></button>
  </>;
}
