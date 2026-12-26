import { useState } from 'react';
import { CONFIG } from '../data.js';
import Window, { Accent, Bar, Body, Rule, Tagline } from '../components/Window.jsx';

const SOCIALS = [
  { name: 'GitHub', href: CONFIG.github, external: true, art: (
<svg
viewBox="0 0 96 96" width="30" height="30" aria-hidden="true">
<path fill="#fff" transform="scale(1,-1) translate(0,-84)"
d="M48 84q20 0 34 -14t14 -34q0 -10 -4 -19.5t-11.5 -16t-17.5 -10.5q-3 0 -3 3v4.5v8.5q0 6 -3 9q22 2 22 24q0 7 -5 12q2 6 -1 13q-4 1 -13 -5q-6 2 -12 2t-12 -2q-4 3 -7.5 4t-4.5 1h-1q-3 -7 -1 -13q-4 -5 -4 -12q0 -22 21 -24q-2 -2 -3 -7q-9 -4 -14 4q-3 5 -7 5q-3 0 -2.5 -1t2.5 -2q3 -2 5 -7q3 -8 16 -5v-6v-3q0 -3 -3 -3q-15 5 -24 17.5t-9 28.5q0 20 14 34t34 14z" />
</svg>
  ) },
  { name: 'LinkedIn', href: CONFIG.linkedin, external: true, art: (
<svg
viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
<rect width="24" height="24" rx="3" fill="#0a66c2" />
<circle cx="6.6" cy="6.8" r="1.7" fill="#fff" />
<rect x="5" y="9.5" width="3.2" height="9" fill="#fff" />
<path fill="#fff"
d="M10.2 9.5h3v1.3c.5-.9 1.6-1.5 2.9-1.5 2.6 0 3.2 1.7 3.2 3.9V18.5h-3.2v-4.6c0-1.1-.1-2-1.3-2s-1.4 1-1.4 2v4.6h-3.2z" />
</svg>
  ) },
  { name: 'Email', href: `mailto:${CONFIG.email}`, external: false, art: (
<svg viewBox="0 0 24 24" width="30" height="30"
aria-hidden="true">
<rect x="2" y="4.5" width="20" height="15" rx="2.5" fill="#fff" />
<path d="M3 6.5l9 7 9-7" fill="none" stroke="#12161f" strokeWidth="1.8" strokeLinejoin="round" />
</svg>
  ) },
  { name: 'Facebook', href: CONFIG.facebook, external: true, art: (
<svg
viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
<circle cx="12" cy="12" r="12" fill="#1877f2" />
<path fill="#fff"
d="M13.4 22v-8h2.7l.5-3.2h-3.2V8.7c0-.9.4-1.7 1.8-1.7h1.5V4.2S15.4 4 14.2 4C11.7 4 10.1 5.5 10.1 8.2v2.6H7.4V14h2.7v8z" />
</svg>
  ) },
];

export default function Socials({ onOpen, ...win }) {
  const [label, setLabel] = useState('Copy Profile Link');
  const copy = () => {
    navigator.clipboard?.writeText(window.location.href);
    setLabel('Link copied');
  };

  return (
    <Window {...win} title="Socials">
      <Body className="grid grid-cols-[.85fr_2fr] gap-[26px] px-[34px] pt-[26px] pb-[30px] max-lg:grid-cols-1 max-lg:px-[22px] max-lg:py-7">
        <div className="flex min-w-0 flex-col gap-3.5">
          <Bar />
          <h2 className="text-[36px] leading-[1.05] text-white phone:text-[30px]">My <Accent>Socials</Accent></h2>
          <p className="text-[14px] leading-[1.75] text-[#e4e8ef]">Connect with me across platforms for projects, code, and updates.</p>
          <Rule />
          <Tagline words={['Connect', 'Collaborate', 'Grow']} className="text-[12px] text-[#cfcfcf] lg:text-[11px] lg:tracking-[.06em] lg:whitespace-nowrap" dot="lg:mx-1" />
        </div>
        <div className="flex min-w-0 flex-col gap-3.5">
          <div className="grid grid-cols-2 gap-2.5 text-[12px]">
            {SOCIALS.map(({ name, href, external, art }) => (
              <a key={name} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="flex min-h-16 items-center gap-[7px] rounded-[9px] border border-solid border-line bg-[rgba(8,12,20,.5)] p-3 text-[14px] text-white hover:border-blue">
                {art}<span>{name}</span>
              </a>
            ))}
          </div>
          <Rule />
          <button type="button" onClick={copy} className="inline-flex items-center gap-[7px] self-start rounded-[9px] border border-solid border-line bg-[#0003] px-3 py-2 text-[12px] text-blue hover:border-blue">
            <svg
viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"
strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
<path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
</svg>
            <span>{label}</span>
          </button>
        </div>
      </Body>
    </Window>
  );
}
