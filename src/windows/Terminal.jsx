import { useEffect, useRef, useState } from 'react';
import { TERMINAL } from '../data.js';
import Window, { Body } from '../components/Window.jsx';

const WELCOME = { text: 'Welcome. Type "help" to see what you can do.' };
const NAMES = ['about', 'work', 'skills', 'experience', 'services', 'resume', 'blog', 'socials', 'contact', 'chess'];

export default function Terminal({ onOpen, ...win }) {
  const [lines, setLines] = useState([WELCOME]);
  const input = useRef(null);
  const output = useRef(null);

  useEffect(() => { if (win.open) input.current.focus({ preventScroll: true }); }, [win.open]);
  useEffect(() => { output.current.scrollTop = output.current.scrollHeight; }, [lines]);

  function onKeyDown(event) {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    const raw = input.current.value.trim();
    input.current.value = '';
    if (!raw) return;

    const [cmd, arg] = raw.toLowerCase().split(/\s+/);
    if (cmd === 'clear') return setLines([]);

    let reply = 'Command not found. Try "help".';
    let target = null;
    if (cmd === 'help') reply = 'Commands: whoami, skills, projects, contact, open <window>, clear';
    else if (cmd === 'open') {
      if (NAMES.includes(arg)) { target = arg; reply = `Opening ${arg}...`; }
      else reply = 'Window not found.';
    } else if (Object.hasOwn(TERMINAL, cmd)) reply = TERMINAL[cmd];

    setLines((old) => [...old, { text: `> ${raw}`, command: true }, { text: reply }]);
    if (target) onOpen(target);
  }

  return (
    <Window {...win} title="Terminal" surface="terminal" autoFocus={false}>
      <Body className="flex flex-col gap-2.5 px-[22px] pt-5 pb-[22px]">
        <div ref={output} aria-live="polite" className="min-h-[260px] flex-[1_1_0] overflow-auto px-4 py-3.5 font-code text-[13px] leading-[1.7] whitespace-pre-wrap text-[#cfd6e2] [text-shadow:none] phone:min-h-[220px]">
          {lines.map((line, i) => <div key={i} className={line.command ? 'mt-2 font-semibold text-blue' : ''}>{line.text}</div>)}
        </div>
        <label className="m-0 flex items-center gap-1.5 border-t border-solid border-white/[.12] px-4 py-1.5 font-code text-[14px] text-blue focus-within:bg-[rgba(77,163,255,.1)]">
          <span aria-hidden="true">&gt;</span>
          <input ref={input} onKeyDown={onKeyDown} autoComplete="off" autoCapitalize="off" spellCheck="false" aria-label="Terminal command" className="min-h-[38px] min-w-0 flex-1 rounded-none border-0 bg-transparent p-2.5 text-[14px] text-white phone:text-[16px]" />
        </label>
      </Body>
    </Window>
  );
}
