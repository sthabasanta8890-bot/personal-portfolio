import { useEffect, useRef } from 'react';

const zone = 'Asia/Kathmandu';
const timeFormat = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit' });
const dateFormat = new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/* Live Kathmandu clock and date */
export default function Clock() {
  const hour = useRef(null);
  const minute = useRef(null);
  const second = useRef(null);
  const date = useRef(null);

  useEffect(() => {
    let frame;
    const turn = (ref, deg) => ref.current.setAttribute('transform', `rotate(${deg} 100 100)`);
    function tick() {
      const now = new Date();
      const t = {};
      timeFormat.formatToParts(now).forEach((p) => { t[p.type] = Number(p.value); });
      const s = t.second + now.getMilliseconds() / 1000;
      const m = t.minute + s / 60;
      turn(second, s * 6);
      turn(minute, m * 6);
      turn(hour, ((t.hour % 12) + m / 60) * 30);
      date.current.textContent = dateFormat.format(now);
      frame = requestAnimationFrame(tick);
    }
    tick();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <svg viewBox="0 0 200 200" role="img" aria-label="Clock showing Kathmandu time" className="pointer-events-none absolute top-[70px] left-[56%] size-[180px] -translate-x-1/2 rounded-full shadow-[8px_14px_28px_rgba(0,0,0,.6)] brightness-[.78] max-lg:top-10 max-lg:size-[140px] phone:top-[420px] phone:left-6 phone:size-[90px] phone:translate-x-0 short:hidden">
        <defs>
          <linearGradient id="ck-rim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#b9bab8" />
          </linearGradient>
          <linearGradient id="ck-gold" gradientUnits="userSpaceOnUse" x1="40" y1="40" x2="160" y2="160">
            <stop offset="0" stopColor="#e8c15a" /><stop offset=".5" stopColor="#c4921f" /><stop offset="1" stopColor="#e0b445" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="100" fill="url(#ck-rim)" />
        <circle cx="100" cy="100" r="91" fill="#d6d7d4" />
        <circle cx="100" cy="100" r="88.5" fill="#f1f1ee" />
        <g stroke="#333">
          {Array.from({ length: 60 }, (_, i) => (
            <line key={i} x1="100" y1="15" x2="100" y2={i % 5 ? 19 : 22} strokeWidth={i % 5 ? 0.7 : 2} transform={`rotate(${i * 6} 100 100)`} />
          ))}
        </g>
        <g className="fill-[#222] font-['Manrope',Arial,sans-serif] text-[15px] font-medium [dominant-baseline:central] [text-anchor:middle]">
          {Array.from({ length: 12 }, (_, i) => {
            const n = i + 1;
            const a = (n * Math.PI) / 6;
            return <text key={n} x={100 + 66 * Math.sin(a)} y={100 - 66 * Math.cos(a)}>{n}</text>;
          })}
        </g>
        <g stroke="url(#ck-gold)" strokeLinecap="round">
          <line ref={hour} x1="100" y1="112" x2="100" y2="53" strokeWidth="5.5" />
          <line ref={minute} x1="100" y1="115" x2="100" y2="25" strokeWidth="4" />
          <line ref={second} x1="100" y1="124" x2="100" y2="20" strokeWidth="1.4" />
        </g>
        <circle cx="100" cy="100" r="5" fill="#c4921f" />
        <circle cx="100" cy="100" r="1.6" fill="#6b4d0a" />
      </svg>
      <div ref={date} className="pointer-events-none absolute top-[264px] left-[56%] -translate-x-1/2 text-[14px] font-semibold tracking-[.08em] whitespace-nowrap text-[#d9b25a] [text-shadow:0_2px_8px_rgba(0,0,0,.8)] max-lg:top-48 max-lg:text-[13px] phone:top-[520px] phone:left-[69px] phone:text-[10px] phone:tracking-[.02em] short:hidden" />
    </>
  );
}
