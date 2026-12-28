import { CONFIG } from '../data.js';
import Window, { Accent, Body } from '../components/Window.jsx';

const Strong = ({ children }) => <strong className="font-semibold text-blue">{children}</strong>;
const text = 'text-[19px] leading-[1.75] text-[#e4e8ef] phone:text-[14px]';

export default function About({ onOpen, ...win }) {
  return (
    <Window {...win} title="About Me">
      <Body className="flex flex-col gap-4 px-10 pt-[26px] pb-7 max-lg:gap-[26px] max-lg:px-[22px] max-lg:pt-[26px] max-lg:pb-[30px] phone:px-5 phone:py-6">
        <h2 className="text-[56px] leading-[1.05] text-white phone:text-[30px]">About <Accent>me</Accent></h2>
        <p className="text-[24px] leading-[1.55] text-white phone:text-[16px]">
          Hi, my name is <Strong>{CONFIG.name}</Strong>. I'm a passionate software developer from Gajuri, Dhading, currently living in Kathmandu.
        </p>
        <p className={text}>
          I love making creative designs and solving problems with clean logic. I'm strongest in <Strong>Laravel</Strong>, <Strong>Filament</Strong> and <Strong>backend logic</Strong>, turning rough ideas into solid systems that feel effortless to use.
        </p>
        <p className={text}>My goal is to become <strong>the best developer</strong> in the industry, and I'm learning and building a little more every day.</p>
      </Body>
    </Window>
  );
}
