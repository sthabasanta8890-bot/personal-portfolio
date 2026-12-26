import { useEffect, useRef, useState } from 'react';

const SURFACE = {
  default: 'border-line bg-glass backdrop-blur-[4px] shadow-[0_30px_80px_#0009] max-lg:bg-[rgba(14,16,22,.55)] phone:rounded-none phone:border-0 phone:bg-[rgba(14,16,22,.62)]',
  contact: 'border-line bg-glass backdrop-blur-[4px] shadow-[0_30px_80px_#0009]',
  experience: 'border-[rgba(150,170,200,.32)] bg-[rgba(10,15,26,.92)] backdrop-blur-[10px] shadow-[0_30px_80px_#0009] lg:shadow-[0_0_0_100vmax_rgba(0,0,0,.5),0_20px_60px_rgba(0,0,0,.6)] phone:rounded-none phone:border-0',
  terminal: 'border-line bg-[rgba(8,10,12,.94)] backdrop-blur-[4px] shadow-[0_30px_80px_#0009] phone:rounded-none phone:border-0',
};

const BAR = {
  default: { bar: 'border-line bg-black/25 pl-[18px]', name: 'text-[14px]', button: 'text-ink' },
  work: { bar: 'border-line bg-black/25 pl-[18px]', name: 'text-[14px] font-bold', button: 'text-ink' },
  experience: { bar: 'border-[rgba(150,170,200,.22)] bg-white/[.03] pl-5', name: 'text-[15px] font-semibold', button: 'text-white' },
};

const CROSS = (cap) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap={cap} aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
const DASH = (cap) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap={cap} aria-hidden="true">
    <path d="M5 12h14" />
  </svg>
);

/* One component for every popup: title bar, close, drag, size and position */
export default function Window({ id, title, open, desktop, onClose, surface = 'default', bar = 'default', minimize, close = true, textButtons, roundCaps = true, autoFocus = true, children }) {
  const ref = useRef(null);
  const closeRef = useRef(null);
  const [position, setPosition] = useState(null); // null = centred
  const style = BAR[bar];
  const cap = roundCaps ? 'round' : undefined;

  useEffect(() => {
    if (!open) return;
    setPosition(null);
    if (autoFocus) closeRef.current?.focus({ preventScroll: true });
  }, [open, desktop, autoFocus]);

  function startDrag(event) {
    if (!desktop || event.target.closest('button')) return;
    const el = event.currentTarget;
    const win = ref.current;
    const rect = win.getBoundingClientRect();
    const dx = event.clientX - rect.left;
    const dy = event.clientY - rect.top;
    setPosition({ left: rect.left, top: rect.top });
    el.setPointerCapture(event.pointerId);

    const move = (e) => setPosition({
      left: Math.max(0, Math.min(window.innerWidth - win.offsetWidth, e.clientX - dx)),
      top: Math.max(0, Math.min(window.innerHeight - 44, e.clientY - dy)),
    });
    const stop = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('lostpointercapture', stop);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('lostpointercapture', stop);
  }

  const placed = !desktop ? undefined
    : position ? { ...position, transform: 'none' }
    : { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' };

  const button = `grid h-11 w-12 place-items-center border-0 bg-transparent ${style.button}`;

  return (
    <section
      ref={ref} id={`win-${id}`} role="dialog" aria-labelledby={`t-${id}`} hidden={!open} style={{ ...placed, zIndex: 10 }}
      className={`absolute flex max-h-[calc(100dvh-40px)] animate-pop flex-col overflow-hidden rounded-[14px] border border-solid lg:h-[min(537px,calc(100vh-32px))] lg:w-[740px] max-lg:fixed max-lg:top-4 max-lg:right-4 max-lg:left-[220px] max-lg:max-h-[calc(100dvh-32px)] phone:top-0 phone:right-0 phone:bottom-0 phone:left-0 phone:h-dvh phone:max-h-dvh ${SURFACE[surface]}`}
    >
      <div onPointerDown={startDrag} className={`flex h-11 flex-none cursor-grab touch-none items-center gap-2.5 border-b border-solid select-none ${style.bar}`}>
        <span id={`t-${id}`} className={`flex-1 text-blue ${style.name}`}>{title}</span>
        {minimize && (
          <button type="button" className={`${button} hover:bg-[#fff2]`} onClick={onClose} aria-label="Minimize window">
            {textButtons ? '−' : DASH(cap)}
          </button>
        )}
        {close && (
          <button ref={closeRef} type="button" className={`${button} hover:bg-[#c42b1c]`} onClick={onClose} aria-label="Close window">
            {textButtons ? '×' : CROSS(cap)}
          </button>
        )}
      </div>
      {children}
    </section>
  );
}

/* Scrollable body of a popup */
export function Body({ className, shadow = true, children, ...props }) {
  return (
    <div className={`min-h-0 overflow-auto lg:flex-1 ${shadow ? '[text-shadow:0_1px_10px_#000b]' : ''} ${className}`} {...props}>
      {children}
    </div>
  );
}

/* Small pieces shared by the two-column popups */
export const Bar = ({ className = 'w-[60px]' }) => <span className={`h-[3px] bg-blue ${className}`} />;
export const Rule = ({ className = '' }) => <hr className={`w-full border-0 border-t border-solid border-line ${className}`} />;
export const Dot = ({ className = '' }) => <i className={`inline-block size-[5px] rounded-full bg-blue ${className}`} />;
export const Accent = ({ children, className = '' }) => <em className={`text-blue not-italic ${className}`}>{children}</em>;
export function Tagline({ words, className = 'text-[12px] text-[#cfcfcf]', dot }) {
  return (
    <span className={`uppercase ${className}`}>
      {words.map((word, i) => <span key={word}>{i > 0 && <> <Dot className={dot} /> </>}{word}</span>)}
    </span>
  );
}
