import { useState } from 'react';

/* logos are stored in public/icons/tech */
export const LOGO_PATH = 'icons/tech/';

/* Logo with a coloured letter badge while loading or if the logo cannot load */
export default function TechIcon({ letter, color, text = '#fff', icon, invert, children, size = 'size-5 rounded-[5px] text-[9px]' }) {
  const [state, setState] = useState('loading');
  const plain = children || state === 'ok';
  return (
    <i
      className={`relative grid flex-none place-items-center font-bold not-italic ${size}`}
      style={{ background: plain ? 'none' : color, color: state === 'ok' ? 'transparent' : text }}
    >
      {letter}
      {icon && state !== 'error' && (
        <img
          src={LOGO_PATH + icon} alt="" loading="lazy"
          onLoad={() => setState('ok')} onError={() => setState('error')}
          className={`absolute inset-0 size-full object-contain ${invert ? 'invert' : ''}`}
        />
      )}
      {children}
    </i>
  );
}
