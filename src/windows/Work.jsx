import { useState } from 'react';
import { CONFIG, PROJECTS } from '../data.js';
import { LOGO_PATH } from '../components/TechIcon.jsx';
import Window, { Body } from '../components/Window.jsx';

const LOGOS = {
  Laravel: LOGO_PATH + 'laravel.svg',
  Filament: LOGO_PATH + 'filament.svg',
  Render: LOGO_PATH + 'render.svg',
  MySQL: LOGO_PATH + 'mysql.svg',
  PHP: LOGO_PATH + 'php.svg',
  Python: LOGO_PATH + 'python.svg',
  JavaScript: LOGO_PATH + 'javascript.svg',
  GitHub: LOGO_PATH + 'github.svg',
  React: LOGO_PATH + 'react.svg',
  'Tailwind CSS': LOGO_PATH + 'tailwindcss.svg',
};
const hide = (e) => { e.currentTarget.style.display = 'none'; };

/* small drawn preview for each project card */
function Art({ type }) {
  return (
    <svg viewBox="0 0 145 60" className="h-full w-[65%] max-w-[150px]">
      <rect x="1" y="2" width="143" height="65" rx="5" fill="#192631" stroke="#435564" />
      <path d="M2 8 Q2 3 7 3 H138 Q143 3 143 8 V13 H2Z" fill="#30404d" />
      <g fill="#667987">{[8, 14, 20].map((x) => <circle key={x} cx={x} cy="8" r="1.5" />)}</g>
      <g fill="#354958">
        {[0, 1, 2, 3, 4].map((n) => <rect key={n} x="6" y={19 + n * 7} width={17 - (n % 3) * 3} height="3" rx="1" />)}
        {type === 1 ? (
          <>
            <rect x="38" y="22" width="42" height="4" /><rect x="38" y="31" width="32" height="3" />
            <rect x="38" y="39" width="27" height="3" /><rect x="88" y="21" width="42" height="25" rx="2" />
          </>
        ) : [0, 1, 2].map((n) => (
          <g key={n}>
            <rect x={38 + n * 33} y="21" width="28" height={type === 2 ? 13 : 23} rx="2" />
            <rect x={38 + n * 33} y="49" width="23" height="3" rx="1" />
          </g>
        ))}
      </g>
      <path d="M29 14 V60" stroke="#344553" />
      <rect x="119" y="16" width="12" height="3" rx="1" fill="#36779d" />
    </svg>
  );
}

const dot = <i className="size-[5px] rounded-full bg-[#32a5ff]" />;

export default function Work({ onOpen, ...win }) {
  const [noLogo, setNoLogo] = useState(false); // ◉ if the GitHub logo cannot load
  return (
    <Window {...win} title="Work" bar="work" minimize roundCaps={false}>
      <Body className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-stretch gap-6 p-6 max-lg:grid-cols-1 max-lg:gap-[18px] max-lg:p-[22px] phone:flex phone:flex-col phone:px-4 phone:py-5">
        <div className="flex flex-col justify-center gap-[15px]">
          <span className="block h-[3px] w-12 bg-[#32a5ff]" />
          <h2 className="text-[38px] leading-[1.05] tracking-[-1.5px] text-white max-lg:text-[34px] phone:text-[30px]">My <em className="text-[#32a5ff] not-italic">Work</em></h2>
          <p className="text-[15px] leading-[1.7] text-[#c5ced8] phone:text-[14px]">Selected projects, web applications, and digital builds crafted with modern technologies.</p>
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-solid border-line pt-4 text-[11px] tracking-[1px] text-[#b9c2d0]">
            DESIGN {dot} CODE {dot} SHIP
          </div>
        </div>

        <div className="flex min-w-0 flex-col justify-center">
          <div className="grid grid-cols-2 gap-2.5 tiny:grid-cols-1">
            {PROJECTS.map((project) => (
              <a key={project.title} href={project.href} className="flex min-w-0 flex-col gap-[7px] rounded-xl border border-solid border-[rgba(155,190,225,.27)] bg-[rgba(8,12,20,.5)] p-[9px] text-white transition-all duration-200 ease-[ease] hover:-translate-y-0.5 hover:border-[#32a5ff] hover:bg-[rgba(30,55,75,.6)] focus-visible:border-[#32a5ff] phone:p-[7px]">
                <div aria-hidden="true" className="flex h-[60px] items-end justify-center overflow-hidden rounded-[7px] border border-solid border-[rgba(155,190,225,.15)] bg-[rgba(60,80,100,.3)]">
                  {project.image
                    ? <img src={project.image} alt="" className="size-full object-cover object-top" />
                    : project.art !== null && <Art type={project.art} />}
                </div>
                <h3 className="text-[14px] leading-[1.3] font-semibold text-[#f4f7fa] phone:text-[12px]">{project.title}</h3>
                <div className="flex flex-wrap gap-1 tracking-[.01em]">
                  {project.tags.map((tag) => (
                    <span key={tag} className="inline-flex items-center gap-[5px] rounded-[20px] bg-[rgba(120,155,190,.16)] px-1.5 py-[3px] text-[9px] whitespace-nowrap text-[#d5deea]">
                      {LOGOS[tag] && <img src={LOGOS[tag]} alt="" onError={hide} className="size-[15px] object-contain" />}
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
          <div className="mt-3 border-t border-solid border-line pt-3">
            <a href={CONFIG.workGithub} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-[7px] rounded-[9px] border border-solid border-[rgba(77,163,255,.45)] bg-[rgba(77,163,255,.08)] px-3 py-2 text-[12px] text-[#d5e8ff]">
              <span>{noLogo ? '◉' : <img src={LOGOS.GitHub} alt="" onError={() => setNoLogo(true)} className="block size-[18px] invert" />}</span> View All on GitHub
            </a>
          </div>
        </div>
      </Body>
    </Window>
  );
}
