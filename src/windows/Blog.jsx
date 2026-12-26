import Window, { Accent, Bar, Body, Rule, Tagline } from '../components/Window.jsx';

// To make a card clickable later, add  href: 'blog/first-post.html'  to it.
const POSTS = [
  { tag: 'Filament', title: 'Building Clean Admin Panels with Filament', text: 'How I plan resources, forms and tables so a dashboard stays simple as it grows.', art: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></> },
  { tag: 'Laravel', title: 'Keeping Backend Logic Tidy in Laravel', text: 'Where I put business rules so controllers stay small and readable.', art: <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" /> },
  { tag: 'Journey', title: 'From C++ to Full-Stack Web', text: 'What each language taught me on the way to building web apps.', art: <><path d="M12 3l9 4.5-9 4.5-9-4.5z" /><path d="M3 12l9 4.5 9-4.5" /><path d="M3 16.5L12 21l9-4.5" /></> },
];

export default function Blog({ onOpen, ...win }) {
  return (
    <Window {...win} title="Blog">
      <Body className="grid grid-cols-[.9fr_1.65fr] max-lg:grid-cols-1 max-lg:content-start">
        <div className="flex min-w-0 flex-col gap-4 border-r border-solid border-line pt-9 pr-6 pb-[30px] pl-[30px] max-lg:border-r-0 max-lg:px-6 max-lg:pt-7 max-lg:pb-0 phone:px-[18px] phone:pt-6">
          <Bar />
          <h2 className="text-[42px] leading-[1.05] text-white phone:text-[34px]">My <Accent>Blog</Accent></h2>
          <p className="text-[15px] leading-[1.65] text-[#e4e8ef] phone:text-[14px]">Notes on code, design and the things I learn while building for the web.</p>
          <Rule className="max-lg:mt-1.5" />
          <Tagline words={['Write', 'Share', 'Grow']} className="text-[12px] tracking-[.1em] whitespace-nowrap text-[#cfcfcf]" />
        </div>
        <div className="flex flex-col justify-center gap-3 p-6 max-lg:px-6 max-lg:pt-[22px] max-lg:pb-[34px] phone:px-[18px] phone:pt-5">
          {POSTS.map((post) => (
            <a key={post.title} href={post.href} className="flex items-center gap-4 rounded-[14px] border border-solid border-white/20 bg-[rgba(8,12,20,.5)] p-4 text-white phone:items-start phone:gap-3 phone:p-3.5">
              <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-xl bg-[rgba(77,163,255,.16)] text-blue phone:size-[38px] phone:rounded-[10px]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-[26px] phone:size-[21px]">{post.art}</svg>
              </span>
              <span className="flex min-w-0 flex-1 flex-col gap-[5px]">
                <span className="text-[11px] text-[#9aa4b5]"><b className="mr-2 rounded-[5px] bg-blue px-2 py-[3px] font-semibold text-[#06101f] [text-shadow:none]">{post.tag}</b> Coming soon</span>
                <strong className="text-[17px] leading-[1.3] phone:text-[15px]">{post.title}</strong>
                <span className="text-[13px] leading-[1.55] text-[#c3cbd8]">{post.text}</span>
              </span>
              <span aria-hidden="true" className="flex-none text-[20px] text-blue phone:hidden">&rarr;</span>
            </a>
          ))}
        </div>
      </Body>
    </Window>
  );
}
