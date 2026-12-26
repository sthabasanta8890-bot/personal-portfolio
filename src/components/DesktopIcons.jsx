import { ICONS } from '../data.js';

export default function DesktopIcons({ selected, onOpen }) {
  return (
    <nav aria-label="Portfolio files" className="absolute top-7 left-7 grid grid-flow-col grid-cols-[repeat(3,108px)] grid-rows-[repeat(4,auto)] gap-x-1.5 gap-y-3 max-lg:top-6 max-lg:left-3 max-lg:grid-flow-row max-lg:grid-cols-[repeat(2,96px)] max-lg:grid-rows-none max-lg:gap-x-0 max-lg:gap-y-1 phone:top-3.5 phone:left-1.5 phone:grid-cols-[repeat(2,66px)] phone:gap-y-0">
      {ICONS.map(([id, label]) => (
        <button
          key={id} type="button" data-win={id} onClick={() => onOpen(id)}
          className={`group flex flex-col items-center gap-1.5 rounded-xl border-0 px-1 py-2 text-center text-[13px] font-semibold text-blue hover:bg-white/[.09] phone:gap-[3px] phone:px-0.5 phone:py-[5px] phone:text-[9px] ${selected === id ? 'bg-white/[.09]' : 'bg-transparent'}`}
        >
          <img
            src={`images/icons/${id}.png`} alt="" width="256" height="256"
            className="size-14 object-contain transition-transform duration-150 [filter:brightness(1.3)_contrast(1.2)_drop-shadow(0_0_1px_rgba(255,255,255,.45))_drop-shadow(0_8px_14px_#0009)] group-hover:[transform:translateY(-4px)_scale(1.06)] max-lg:size-16 phone:size-[38px]"
          />
          <span className="tracking-[.01em] [text-shadow:0_1px_8px_#000]">{label}</span>
        </button>
      ))}
    </nav>
  );
}
