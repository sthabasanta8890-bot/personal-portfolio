import { HERO } from '../data.js';

export default function Hero() {
  return (
    <header className="pointer-events-none absolute bottom-12 left-12 flex w-[520px] flex-col gap-[18px] max-lg:right-8 max-lg:bottom-11 max-lg:left-8 max-lg:w-auto phone:right-6 phone:bottom-7 phone:left-6 phone:gap-3">
      <span className="text-[12px] tracking-[.14em] text-blue uppercase">{HERO.eyebrow}</span>
      <h1 className="text-[length:clamp(28px,4vw,40px)] leading-[1.15] text-white [text-shadow:0_2px_24px_#0009] max-lg:text-[49px] phone:text-[30px]">
        Hi, I'm <em className="text-blue not-italic">{HERO.name}</em>
      </h1>
      <p className="text-[14px] leading-[1.6] text-soft phone:text-[13px]">{HERO.text}</p>
    </header>
  );
}
