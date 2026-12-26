import Window, { Accent, Bar, Body, Rule, Tagline } from '../components/Window.jsx';

/* line widths (%) of the drawn page preview */
const LINES = [
  [46, 62],
  [100, 96, 70],
  [50, 100, 84, 92, 60, 100, 74],
  [64, 96, 100, 70, 52, 100, 80],
  [54, 38],
];

const Lines = ({ set }) => (
  <div className="flex flex-col gap-[5px]">
    {LINES[set].map((width, i) => <i key={i} className="block h-1 rounded-sm bg-white/20" style={{ width: `${width}%` }} />)}
  </div>
);
const Head = ({ children }) => <b className="border-t border-solid border-white/10 pt-2 text-[9px] font-semibold text-white">{children}</b>;
const icon = { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const button = 'inline-flex min-h-[50px] items-center justify-center gap-[9px] rounded-[10px] border border-solid px-4 py-2.5 text-[15px] [text-shadow:none]';

export default function Resume({ onOpen, ...win }) {
  return (
    <Window {...win} title="Resume.pdf">
      <Body className="grid grid-cols-[.95fr_1.65fr] max-lg:grid-cols-1 max-lg:content-start">
        <div className="flex min-w-0 flex-col gap-3.5 border-r border-solid border-line pt-11 pr-[34px] pb-10 pl-11 max-lg:border-r-0 max-lg:px-[26px] max-lg:pt-8 max-lg:pb-0 phone:px-[18px] phone:pt-[26px]">
          <Bar />
          <h2 className="text-[50px] leading-[1.05] text-white phone:text-[36px]">Re<Accent>sume</Accent></h2>
          <p className="text-[16px] leading-[1.7] text-[#e4e8ef] phone:text-[14px]">Full-stack web developer focused on Laravel, Filament, React, APIs, databases, and clean UI.</p>
          <Rule className="max-lg:mt-1.5" />
          <Tagline words={['PDF', 'Print', 'Ready']} />
        </div>
        <div className="grid grid-cols-[1.15fr_1fr] items-start gap-7 px-[34px] py-9 max-lg:px-[26px] max-lg:pt-6 max-lg:pb-9 phone:grid-cols-1 phone:gap-5 phone:px-[18px] phone:pt-[22px] phone:pb-[34px]">
          <div aria-hidden="true" className="flex aspect-[210/297] flex-col gap-2.5 overflow-hidden rounded-xl border border-solid border-white/[.22] bg-[rgba(20,26,38,.72)] px-4 py-[18px] phone:w-full phone:max-w-[280px] phone:justify-self-center">
            <Lines set={0} />
            <Head>Summary</Head>
            <Lines set={1} />
            <Head>Stack: Laravel &bull; Filament &bull; React &bull; APIs</Head>
            <div className="flex flex-wrap gap-1">
              {['Laravel', 'Filament', 'React', 'PHP', 'MySQL', 'Python'].map((chip) => (
                <span key={chip} className="rounded-[3px] bg-white/10 px-[5px] py-0.5 text-[7px] text-[#cfd6e2]">{chip}</span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-[7px]"><Head>Projects</Head><Lines set={2} /></div>
              <div className="flex flex-col gap-[7px]"><Head>Experience</Head><Lines set={3} /></div>
            </div>
            <Head>Contact</Head>
            <Lines set={4} />
          </div>
          <div className="flex flex-col gap-3.5 phone:-order-1">
            <a href="resume.pdf" download="Resume.pdf" className={`${button} border-blue bg-blue text-[#06101f] shadow-[0_0_22px_rgba(77,163,255,.35)] hover:bg-[#fff1]`}>
              <svg {...icon}><path d="M12 4v11M7 11l5 5 5-5M5 20h14" /></svg>Download PDF
            </a>
            <a href="resume.pdf" target="_blank" rel="noopener noreferrer" className={`${button} border-white/[.28] bg-white/[.06] text-white`}>
              <svg {...icon}><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" /><circle cx="12" cy="12" r="2.8" /></svg>Preview Full
            </a>
            <Rule className="my-2" />
            <dl className="m-0 flex flex-col">
              <dt className="text-[13px] text-[#9aa4b5]">Format</dt>
              <dd className="mx-0 mt-0.5 mb-3.5 text-[17px] text-white">A4 PDF</dd>
              <dt className="text-[13px] text-[#9aa4b5]">Updated</dt>
              <dd className="mx-0 mt-0.5 mb-3.5 text-[17px] text-white">Dec 2026</dd>
            </dl>
          </div>
        </div>
      </Body>
    </Window>
  );
}
