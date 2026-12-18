import type { IconType } from 'react-icons';
import {
  SiBootstrap,
  SiCpanel,
  SiCss,
  SiFigma,
  SiGithub,
  SiGooglesearchconsole,
  SiHtml5,
  SiJavascript,
  SiJquery,
  SiJson,
  SiLaravel,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiXml,
} from 'react-icons/si';
import { FiCamera, FiGlobe, FiLock, FiPenTool } from 'react-icons/fi';
import { TbApi } from 'react-icons/tb';
import FadeIn from '../components/FadeIn';

type Skill = { name: string; icon: IconType; color: string };

const GROUPS: { title: string; skills: Skill[] }[] = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS', icon: SiCss, color: '#663399' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
      { name: 'Material UI', icon: SiMui, color: '#007FFF' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
      { name: 'jQuery', icon: SiJquery, color: '#0769AD' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Core PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'REST API', icon: TbApi, color: '#D7E2EA' },
      { name: 'Auth & Authorization', icon: FiLock, color: '#F5B841' },
      { name: 'JSON', icon: SiJson, color: '#D7E2EA' },
      { name: 'XML', icon: SiXml, color: '#F29111' },
    ],
  },
  {
    title: 'Tools & Hosting',
    skills: [
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
      { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
      { name: 'cPanel', icon: SiCpanel, color: '#FF6C2C' },
      { name: 'Hosting & Domain', icon: FiGlobe, color: '#4FC3F7' },
      { name: 'Google Console', icon: SiGooglesearchconsole, color: '#4285F4' },
    ],
  },
  {
    title: 'Creative',
    skills: [
      { name: 'Design', icon: FiPenTool, color: '#F24E1E' },
      { name: 'Photography', icon: FiCamera, color: '#D7E2EA' },
    ],
  },
];

const SOFT_SKILLS = [
  'Project Management',
  'Teamwork',
  'Leadership',
  'Time Management',
  'Effective Communication',
  'Public Relations',
];

const ALL_SKILLS = GROUPS.flatMap((g) => g.skills);

export default function SkillsSection() {
  return (
    <section id="skills" className="relative px-5 sm:px-8 md:px-10 pt-10 pb-24 sm:pb-28 md:pb-32">
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-10 sm:mb-12 md:mb-14"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Skills
      </FadeIn>

      <div className="max-w-5xl mx-auto flex flex-col items-center gap-6 sm:gap-8">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {ALL_SKILLS.map(({ name, icon: Icon, color }, i) => (
            <FadeIn key={name} delay={i * 0.02} y={16}>
              <div
                className="group flex items-center gap-2 sm:gap-2.5 rounded-xl sm:rounded-2xl border border-[#D7E2EA]/15 bg-[#121317] px-3 sm:px-4 py-2 sm:py-2.5 transition-colors duration-300 hover:border-[#D7E2EA]/50"
                style={{ ['--skill-color' as string]: color }}
              >
                <Icon
                  aria-hidden
                  className="shrink-0 text-base sm:text-lg text-[#D7E2EA]/80 transition-colors duration-300 group-hover:text-[var(--skill-color)]"
                />
                <span className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[11px] sm:text-xs whitespace-nowrap">
                  {name}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1} y={16} className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {SOFT_SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-[#D7E2EA]/30 text-[#D7E2EA]/80 font-light uppercase tracking-wider px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs transition-colors duration-300 hover:bg-[#D7E2EA] hover:text-[#0C0C0C]"
            >
              {skill}
            </span>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
