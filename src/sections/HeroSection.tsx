import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import PORTRAIT from '../assets/jack.webp';

import { PROFILE } from '../data/profile';

const NAV_LINKS = ['About', 'Experience', 'Projects', 'Contact'];

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      {/* Navbar */}
      <FadeIn as="nav" delay={0} y={-20} className="relative z-20 flex justify-center gap-x-4 sm:gap-x-10 md:gap-x-14 lg:gap-x-16 px-4 sm:px-6 md:px-10 pt-6 md:pt-8">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            className="text-[#D7E2EA] font-medium uppercase tracking-wider text-[13px] sm:text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
          >
            {link}
          </a>
        ))}
      </FadeIn>

      {/* Heading */}
      <div className="overflow-hidden">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw] mt-6 sm:mt-4 md:-mt-5">
            Hi, i&apos;m {PROFILE.firstName}
          </h1>
        </FadeIn>
      </div>

      {/* Portrait */}
      {/* Positioning lives on a plain div: Framer Motion's transform would override Tailwind's translate classes. */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] sm:max-w-[calc((100svh_-_15vw_-_120px)*0.75)] md:max-w-[calc((100svh_-_16vw_-_120px)*0.75)] lg:max-w-[calc((100svh_-_17.5vw_-_120px)*0.75)] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0">
      <FadeIn delay={0.6} y={30}>
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
        >
          <img src={PORTRAIT} alt={PROFILE.name} className="w-full h-auto block select-none" draggable={false} />
        </Magnet>
      </FadeIn>
      </div>

      {/* Bottom bar */}
      <div className="relative z-20 mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10">
        <FadeIn
          as="p"
          delay={0.35}
          y={20}
          className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
          style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
        >
          {PROFILE.heroTagline}
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
