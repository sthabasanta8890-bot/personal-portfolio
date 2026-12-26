import TechIcon from '../components/TechIcon.jsx';
import Window, { Accent, Bar, Body, Rule, Tagline } from '../components/Window.jsx';

const SERVICES = [
  {
    title: 'Full-Stack Web Apps',
    text: 'Custom web platforms built from database schema to responsive UI.',
    art: <><path d="M12 3l9 4.5-9 4.5-9-4.5z" /><path d="M3 12l9 4.5 9-4.5" /><path d="M3 16.5L12 21l9-4.5" /></>,
    tags: [
      { name: 'Laravel', letter: 'L', color: '#ff2d20', icon: 'laravel.svg' },
      { name: 'React', letter: 'R', color: '#149eca', icon: 'react.svg' },
      { name: 'MySQL', letter: 'M', color: '#00758f', icon: 'mysql.svg' },
    ],
  },
  {
    title: 'Admin Dashboards & Panels',
    text: 'Fast, role-based internal tools, CRUD panels, and business reporting.',
    art: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
    tags: [
      { name: 'Filament', letter: 'F', color: '#fdae4b', text: '#111', icon: 'filament.svg' },
      { name: 'Tailwind', letter: 'T', color: '#06b6d4', icon: 'tailwindcss.svg' },
      { name: 'PHP', letter: 'P', color: '#777bb4', icon: 'php.svg' },
    ],
  },
  {
    title: 'REST APIs & Integrations',
    text: 'Secure API architecture, auth flows, and third-party service connections.',
    art: <><circle cx="12" cy="12" r="3" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M6.5 6.5l3.4 3.4M17.5 6.5l-3.4 3.4M6.5 17.5l3.4-3.4M17.5 17.5l-3.4-3.4" /></>,
    tags: [
      { name: 'APIs', svg: 'APIs' },
      { name: 'Docker', letter: 'D', color: '#2496ed', icon: 'docker.svg' },
      { name: 'Cloudflare', letter: 'C', color: '#f38020', icon: 'cloudflare.svg' },
    ],
  },
  {
    title: 'Frontend UI & Optimization',
    text: 'Clean dark/light interfaces, mobile responsiveness, and speed/SEO polish.',
    art: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /><path d="M12 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></>,
    tags: [
      { name: 'TypeScript', letter: 'TS', color: '#3178c6', icon: 'typescript.svg' },
      { name: 'React', letter: 'R', color: '#149eca', icon: 'react.svg' },
      { name: 'SEO', svg: 'SEO' },
    ],
  },
];

const line = { viewBox: '0 0 24 24', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const SMALL = {
  APIs: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />,
  SEO: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4M8 11l2 2 4-4" /></>,
};
const SIZE = 'size-[13px] rounded text-[7px]';

export default function Services({ onOpen, ...win }) {
  return (
    <Window {...win} title="Services">
      <Body className="grid grid-cols-[.9fr_1.65fr] max-lg:grid-cols-1 max-lg:content-start">
        <div className="flex min-w-0 flex-col gap-4 border-r border-solid border-line pt-7 pr-5 pb-6 pl-[26px] max-lg:border-r-0 max-lg:px-6 max-lg:pt-7 max-lg:pb-0 phone:px-[18px] phone:pt-6">
          <Bar />
          <h2 className="text-[36px] leading-[1.05] text-white phone:text-[34px]">What I <Accent>Build</Accent></h2>
          <p className="text-[15px] leading-[1.65] text-[#e4e8ef] phone:text-[14px]">End-to-end web applications, admin dashboards, APIs, and clean interfaces tailored for performance.</p>
          <button type="button" onClick={() => onOpen('contact')} className="flex min-h-[46px] w-full items-center justify-between rounded-[10px] border border-solid border-blue bg-blue px-[18px] py-0 text-[15px] text-[#06101f] shadow-[0_0_22px_rgba(77,163,255,.35)] [text-shadow:none] hover:bg-[#fff1]">
            <span>Start a Project</span><span aria-hidden="true">+</span>
          </button>
          <Rule className="max-lg:mt-1.5" />
          <Tagline words={['Clean', 'Scalable', 'Direct']} className="text-[11px] tracking-[.08em] whitespace-nowrap text-[#cfcfcf]" dot="mx-[5px]" />
        </div>
        <div className="grid grid-cols-2 content-center gap-2.5 p-4 max-lg:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] max-lg:gap-3 max-lg:px-6 max-lg:pt-[22px] max-lg:pb-[34px] phone:grid-cols-1 phone:px-[18px] phone:pt-5">
          {SERVICES.map((service) => (
            <article key={service.title} className="flex flex-col gap-1.5 rounded-[14px] border border-solid border-white/20 bg-[rgba(8,12,20,.5)] px-2.5 py-3 transition-[border-color,transform] duration-150 ease-[ease] hover:border-blue hover:[transform:translateY(-2px)] max-lg:gap-2 max-lg:px-[11px] max-lg:py-4">
              <svg {...line} stroke="currentColor" strokeWidth="1.8" className="size-[26px] text-blue max-lg:size-8">{service.art}</svg>
              <h3 className="text-[16px] leading-[1.3] text-white">{service.title}</h3>
              <p className="text-[12px] leading-[1.45] text-[#c3cbd8] max-lg:text-[13px] max-lg:leading-[1.55]">{service.text}</p>
              <div className="mt-auto flex flex-wrap gap-1 pt-1">
                {service.tags.map(({ name, svg, ...icon }) => (
                  <span key={name} className="inline-flex items-center gap-1 rounded-full bg-white/[.08] px-1.5 py-[3px] text-[10.5px] whitespace-nowrap text-[#e4e8ef]">
                    {svg
                      ? <TechIcon size={SIZE}><svg {...line} stroke="#4da3ff" strokeWidth="2.2" className="size-3.5">{SMALL[svg]}</svg></TechIcon>
                      : <TechIcon size={SIZE} {...icon} />}
                    {name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Body>
    </Window>
  );
}
