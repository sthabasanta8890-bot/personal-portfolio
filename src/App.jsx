import { useCallback, useEffect, useState } from 'react';
import Clock from './components/Clock.jsx';
import DesktopIcons from './components/DesktopIcons.jsx';
import Hero from './components/Hero.jsx';
import useMediaQuery from './hooks/useMediaQuery.js';
import About from './windows/About.jsx';
import Chess from './windows/Chess.jsx';
import Blog from './windows/Blog.jsx';
import Contact from './windows/Contact.jsx';
import Experience from './windows/Experience.jsx';
import Resume from './windows/Resume.jsx';
import Services from './windows/Services.jsx';
import Skills from './windows/Skills.jsx';
import Socials from './windows/Socials.jsx';
import Terminal from './windows/Terminal.jsx';
import Work from './windows/Work.jsx';

const WINDOWS = { about: About, work: Work, skills: Skills, experience: Experience, services: Services, resume: Resume, blog: Blog, socials: Socials, contact: Contact, terminal: Terminal, chess: Chess };

export default function App() {
  const desktop = useMediaQuery('(min-width: 1024px)');
  const [active, setActive] = useState(null); // open popup
  const [selected, setSelected] = useState('about'); // highlighted icon

  const open = useCallback((id) => {
    setActive(id);
    setSelected(id);
  }, []);

  const close = useCallback(() => {
    document.querySelector(`[data-win="${active}"]`)?.focus({ preventScroll: true });
    setActive(null);
  }, [active]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && active) close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [active, close]);

  return (
    <main className="relative h-dvh w-full overflow-hidden text-ink [background:url(/images/hero.jpg)_right_top/cover_no-repeat_#0b0b0b] lg:[background:linear-gradient(270deg,#0b0b0b_5vw,transparent_calc(5vw+170px)),linear-gradient(90deg,#0b0b0b_calc(100%-177.8vh-5vw),transparent_calc(100%-177.8vh-5vw+220px)),url(/images/hero.jpg)_calc(100%-5vw)_top/auto_100%_no-repeat_#0b0b0b] max-lg:[background:linear-gradient(to_top,#0b0b0bf0,transparent_48%),linear-gradient(90deg,#0b0b0bd9,transparent_60%),url(/images/hero.jpg)_87%_center/cover_no-repeat_#0b0b0b]">
      <DesktopIcons selected={selected} onOpen={open} />
      <Hero />
      <Clock />
      {/* all popups stay mounted so typed text and terminal history are kept */}
      {Object.entries(WINDOWS).map(([id, Popup]) => (
        <Popup key={id} id={id} open={active === id} desktop={desktop} onClose={close} onOpen={open} />
      ))}
    </main>
  );
}
