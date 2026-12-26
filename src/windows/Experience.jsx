import { EXPERIENCE } from '../data.js';
import Window, { Accent, Bar, Body, Dot } from '../components/Window.jsx';

export default function Experience({ onOpen, ...win }) {
  return (
    <Window {...win} title="Education & Learning" bar="experience" surface="experience" minimize close={false} autoFocus={false}>
      <Body shadow={false} className="grid grid-cols-[36.3%_1fr] max-lg:grid-cols-1 max-lg:content-start">
        <div className="relative flex min-w-0 flex-col border-r border-solid border-[rgba(150,170,200,.22)] pt-[41px] pr-6 pb-10 pl-[35px] after:absolute after:right-[12%] after:bottom-0 after:left-[12%] after:h-0.5 after:bg-[linear-gradient(90deg,transparent,#4da3ff,transparent)] max-lg:border-r-0 max-lg:px-6 max-lg:pt-7 max-lg:pb-0 max-lg:after:hidden phone:px-[18px] phone:pt-6">
          <Bar className="mb-7 w-[52px] max-lg:mb-[18px]" />
          <h2 className="text-[41px] leading-[1.12] text-white phone:text-[34px]">Learning <Accent className="block">Story</Accent></h2>
          <p className="mt-[22px] text-[15.5px] leading-[1.55] text-[#b7c0ce] phone:mt-4 phone:text-[14px]">A creative design and learning journey leading into full-stack web applications.</p>
          <span className="mt-[35px] text-[14px] leading-[1.4] tracking-[.02em] whitespace-nowrap text-[#b7c0ce] uppercase phone:mt-5">
            <b>Craft</b><Dot className="mx-2" /><b>Code</b><Dot className="mx-2" /><b>Evolve</b>
          </span>
        </div>
        <ol className="m-0 flex list-none flex-col gap-[11px] pt-[35px] pr-[35px] pb-[30px] pl-[22px] max-lg:pt-7 max-lg:pr-6 max-lg:pb-[34px] max-lg:pl-[18px] phone:px-4 phone:pt-6">
          {EXPERIENCE.map((item) => (
            <li key={item.title} className="relative ml-10 rounded-[11px] border border-solid border-[rgba(150,170,200,.3)] bg-[#19212f] px-[15px] pt-[15px] pb-3.5 before:absolute before:top-[25px] before:-left-9 before:z-1 before:size-[13px] before:rounded-full before:bg-blue before:shadow-[0_0_12px_rgba(77,163,255,.85)] after:absolute after:top-[-13px] after:bottom-0 after:left-[-31px] after:w-0.5 after:bg-blue first:after:top-8 last:after:bottom-auto last:after:h-[45px] phone:ml-[30px] phone:p-3.5 phone:before:left-[-29px] phone:after:left-[-24px]">
              <div className="mb-[7px] flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                <h3 className="text-[17px] text-white phone:text-[15px]">{item.title}</h3>
                <span className="rounded-[5px] bg-[#1f86e0] px-2 py-1 text-[12.5px] leading-[1.3] font-semibold whitespace-nowrap text-white">{item.badge}</span>
              </div>
              <p className="text-[14px] leading-[1.38] text-[#b7c0ce] phone:text-[13px] phone:leading-[1.5]">{item.text}</p>
            </li>
          ))}
        </ol>
      </Body>
    </Window>
  );
}
