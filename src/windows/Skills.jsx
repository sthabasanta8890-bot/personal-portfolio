import { CONFIG } from '../data.js';
import TechIcon from '../components/TechIcon.jsx';
import Window, { Accent, Bar, Body, Rule, Tagline } from '../components/Window.jsx';

const SKILLS = [
  { name: 'HTML', letter: '5', color: '#e44d26', icon: 'html5.svg' },
  { name: 'CSS', letter: '3', color: '#2965f1', icon: 'css3.svg' },
  { name: 'JavaScript', letter: 'JS', color: '#f7df1e', text: '#111', icon: 'javascript.svg' },
  { name: 'TypeScript', letter: 'TS', color: '#3178c6', icon: 'typescript.svg' },
  { name: 'React', letter: 'R', color: '#0b3a4a', icon: 'react.svg' },
  { name: 'Tailwind CSS', letter: 'TW', color: '#06b6d4', icon: 'tailwindcss.svg' },
  { name: 'PHP', letter: 'php', color: '#777bb4', icon: 'php.svg' },
  { name: 'Laravel', letter: 'L', color: '#ff2d20', icon: 'laravel.svg' },
  { name: 'Filament', letter: 'F', color: '#f59e0b', text: '#111', icon: 'filament.svg' },
  { name: 'Livewire', letter: 'Lw', color: '#fb70a9', icon: 'livewire.svg' },
  { name: 'Node.js', letter: 'N', color: '#3c873a', icon: 'nodejs.svg' },
  { name: 'REST API', letter: 'API', color: '#0f766e' },
  { name: 'Python', letter: 'Py', color: '#3776ab', icon: 'python.svg' },
  { name: 'C++', letter: 'C+', color: '#00599c', icon: 'cplusplus.svg' },
  { name: 'MySQL', letter: 'My', color: '#00758f', icon: 'mysql.svg' },
  { name: 'Git', letter: 'G', color: '#f05032', icon: 'git.svg' },
  { name: 'GitHub', svg: 'github' },
  { name: 'Docker', letter: 'D', color: '#2496ed', icon: 'docker.svg' },
  { name: 'Linux', letter: 'Li', color: '#333', icon: 'linux.svg' },
  { name: 'Composer', letter: 'Co', color: '#885630', icon: 'composer.svg' },
  { name: 'npm', letter: 'n', color: '#cb3837', icon: 'npm.svg' },
  { name: 'Vite', letter: 'V', color: '#646cff', icon: 'vite.svg' },
  { name: 'VS Code', letter: 'VS', color: '#007acc', icon: 'vscode.svg' },
  { name: 'Postman', letter: 'P', color: '#ff6c37', icon: 'postman.svg' },
  { name: 'XAMPP', letter: 'X', color: '#fb7a24', icon: 'xampp.svg' },
  { name: 'Figma', letter: 'Fg', color: '#1e1e1e', icon: 'figma.svg' },
  { name: 'Illustrator', letter: 'Ai', color: '#330000', text: '#ff9a00', icon: 'illustrator.svg' },
  { name: 'Cloudflare', letter: 'CF', color: '#f38020', icon: 'cloudflare.svg' },
  { name: 'Vercel', letter: 'V', color: '#000', icon: 'vercel.svg' },
  { name: 'Render', letter: 'R', color: '#46e3b7', text: '#111', icon: 'render.svg' },
  { name: 'SEO', svg: 'seo' },
  { name: 'LLMs', svg: 'llms' },
];

const LEARNING = [
  { name: 'PostgreSQL', letter: 'Pg', color: '#336791', icon: 'postgresql.svg' },
  { name: 'Next.js', letter: 'N', color: '#fff', text: '#000', icon: 'nextjs.svg', invert: true },
];

const ART = {
  github: (
    <svg className="size-full object-contain" viewBox="0 0 96 96" aria-hidden="true">
      <path fill="#fff" transform="scale(1,-1) translate(0,-84)"
        d="M48 84q20 0 34 -14t14 -34q0 -10 -4 -19.5t-11.5 -16t-17.5 -10.5q-3 0 -3 3v4.5v8.5q0 6 -3 9q22 2 22 24q0 7 -5 12q2 6 -1 13q-4 1 -13 -5q-6 2 -12 2t-12 -2q-4 3 -7.5 4t-4.5 1h-1q-3 -7 -1 -13q-4 -5 -4 -12q0 -22 21 -24q-2 -2 -3 -7q-9 -4 -14 4q-3 5 -7 5q-3 0 -2.5 -1t2.5 -2q3 -2 5 -7q3 -8 16 -5v-6v-3q0 -3 -3 -3q-15 5 -24 17.5t-9 28.5q0 20 14 34t34 14z" />
    </svg>
  ),
  seo: (
    <svg className="size-full object-contain" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10" cy="10" r="6" fill="none" stroke="#2dd4bf" strokeWidth="2" />
      <path d="M14.5 14.5L20 20" stroke="#2dd4bf" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M7 12l2-2.5 2 1.5 2.5-3.5" fill="none" stroke="#2dd4bf" strokeWidth="1.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  llms: (
    <svg className="size-full object-contain" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2l2.2 6.3L21 10l-6.8 1.7L12 18l-2.2-6.3L3 10l6.8-1.7z" fill="#a78bfa" />
      <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" fill="#c4b5fd" />
    </svg>
  ),
};

const card = 'flex items-center gap-[7px] border border-solid border-line bg-[rgba(8,12,20,.5)] text-white';

function Skill({ name, svg, ...icon }) {
  return <>{svg ? <TechIcon>{ART[svg]}</TechIcon> : <TechIcon {...icon} />}{name}</>;
}

export default function Skills({ onOpen, ...win }) {
  return (
    <Window {...win} title="Skills">
      <Body className="grid grid-cols-[.85fr_2fr] gap-[26px] px-[34px] pt-[26px] pb-[30px] max-lg:grid-cols-1 max-lg:px-[22px] max-lg:py-7">
        <div className="flex min-w-0 flex-col gap-3.5">
          <Bar />
          <h2 className="text-[36px] leading-[1.05] text-white phone:text-[30px]">My <Accent>Skills</Accent></h2>
          <p className="text-[14px] leading-[1.75] text-[#e4e8ef]">A blend of programming, tools and modern technologies to build creative and reliable solutions.</p>
          <Rule />
          <Tagline words={['Learn', 'Build', 'Grow']} />
        </div>
        <div className="flex min-w-0 flex-col gap-3.5">
          <div className="grid grid-cols-4 gap-1.5 phone:grid-cols-2">
            {SKILLS.map((skill) => (
              <span key={skill.name} className={`${card} min-h-[34px] overflow-hidden rounded-[9px] px-1.5 text-[11px] whitespace-nowrap`}><Skill {...skill} /></span>
            ))}
          </div>
          <Rule />
          <div className="flex flex-wrap gap-2 text-[12px]">
            <span>Learning many more in progress...</span>
            {LEARNING.map((skill) => (
              <span key={skill.name} className={`${card} rounded-[20px] px-2 py-1`}><Skill {...skill} /></span>
            ))}
          </div>
          <a href={`mailto:${CONFIG.email}?subject=Skill%20suggestion`} className="inline-flex items-center gap-[7px] self-start rounded-[9px] border border-solid border-line bg-[#0003] px-3 py-2 text-[12px] text-blue hover:border-blue">
            <span aria-hidden="true">+</span>Suggest a Skill
          </a>
        </div>
      </Body>
    </Window>
  );
}
