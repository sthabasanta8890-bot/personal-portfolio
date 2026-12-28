import { useState } from 'react';
import { CONFIG } from '../data.js';
import Window, { Accent, Body } from '../components/Window.jsx';

const field = 'w-full min-w-0 rounded-[9px] border border-solid border-[rgba(155,185,210,.3)] bg-[rgba(25,35,45,.65)] px-3 py-2.5 text-[14px] text-white focus:border-blue focus:outline-1 focus:outline-blue focus:outline-solid';
const label = 'flex min-w-0 flex-col gap-1.5 text-[13px] text-[#eee]';
const button = 'inline-flex min-h-[38px] items-center justify-center gap-[7px] rounded-[10px] border border-solid px-4 py-2.5 text-[13px] hover:bg-[#fff1]';
const dot = <i className="size-[5px] rounded-full bg-blue" />;

export default function Contact({ onOpen, ...win }) {
  const [status, setStatus] = useState('');

  async function send(event) {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    data.append('access_key', 'a6361cf8-e32c-4053-b3fc-4edde1c05d6e');
    setStatus('Sending...');
    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data });
      const result = await response.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus('Message sent. Thank you!');
    } catch {
      setStatus('Could not send. Please use Copy Email instead.');
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      setStatus('Email copied!');
    } catch {
      window.prompt('Copy this email', CONFIG.email);
    }
  }

  return (
    <Window {...win} title="Contact" surface="contact" minimize textButtons>
      <Body className="grid grid-cols-[.85fr_1.5fr] items-stretch gap-7 px-[30px] py-[26px] max-lg:grid-cols-1 max-lg:gap-5 max-lg:p-[22px] phone:gap-[18px] phone:px-4 phone:py-5">
        <div className="flex flex-col justify-center gap-4">
          <span className="h-[3px] w-12 bg-blue" />
          <h2 className="text-[length:clamp(30px,4vw,40px)] leading-[1.05] text-white phone:text-[30px]">Contact <Accent>Me</Accent></h2>
          <p className="text-[14px] leading-[1.7] text-[#b9c3cf] phone:text-[13px]">Open to web development roles, freelance builds, API integrations, and technical collaborations.</p>
          <div className="mt-[18px] flex flex-wrap items-center gap-[9px] border-t border-solid border-line pt-4 text-[11px] tracking-[1px] text-[#b9c3cf] max-lg:mt-0">
            FAST {dot} DIRECT {dot} OPEN
          </div>
        </div>

        <form onSubmit={send} className="flex flex-col gap-3.5">
          <div className="grid grid-cols-2 gap-3 phone:grid-cols-1">
            <label className={label}>Name<input className={`${field} min-h-10`} name="name" placeholder="Your name" autoComplete="name" required /></label>
            <label className={label}>Email<input className={`${field} min-h-10`} name="email" type="email" placeholder="Your email" autoComplete="email" required /></label>
          </div>
          <label className={label}>Subject<input className={`${field} min-h-10`} name="subject" placeholder="Project inquiry" required /></label>
          <label className={label}>Message<textarea className={`${field} min-h-[90px] resize-y`} name="message" placeholder="Write your message..." required /></label>
          <div className="flex flex-wrap gap-2.5 border-t border-solid border-line pt-3.5">
            <button type="submit" className={`${button} border-blue bg-blue text-[#06101f]`}>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 2 9 15M22 2l-7 20-6-7-7-6Z" /></svg>
              Send Message
            </button>
            <button type="button" onClick={copyEmail} className={`${button} border-line bg-transparent text-blue`}>Copy Email</button>
          </div>
          <span aria-live="polite" className="text-[11px] text-soft">{status}</span>
        </form>
      </Body>
    </Window>
  );
}
