'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ShieldCheck, Terminal, Container } from 'lucide-react';

export default function CredentialArtwork({ image, name }: { image: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const Icon = name === 'Terminaled' ? Terminal : name === 'Intro to Docker' ? Container : ShieldCheck;
  return failed ? <span className="credential-artwork" aria-label={`${name} learning credential`}><Icon size={30} strokeWidth={1.3} /></span> : <Image unoptimized src={image} alt={`${name} badge`} width={64} height={64} loading="lazy" onError={() => setFailed(true)} />;
}
