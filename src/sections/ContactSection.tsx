import FadeIn from '../components/FadeIn';
import ContactButton from '../components/ContactButton';
import type { IconType } from 'react-icons';
import { FiMail, FiPhone } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { PROFILE } from '../data/profile';

const SOCIAL_ICONS: Record<string, IconType> = { LinkedIn: FaLinkedinIn, GitHub: SiGithub };

type ContactLink = { label: string; value?: string; href: string; icon: IconType; external?: boolean };

const CONTACT_LINKS: ContactLink[] = [
  ...(PROFILE.phone
    ? [{ label: 'Phone', value: PROFILE.phone, href: `tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`, icon: FiPhone }]
    : []),
  ...(PROFILE.email ? [{ label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, icon: FiMail }] : []),
  ...PROFILE.socials.map((s) => ({
    label: s.label,
    href: s.href,
    icon: SOCIAL_ICONS[s.label] ?? FiMail,
    external: true,
  })),
];

export default function ContactSection() {
  return (
    <footer
      id="contact"
      className="relative px-5 sm:px-8 md:px-10 pt-20 sm:pt-28 md:pt-36 pb-24 sm:pb-10"
      style={{ background: '#0C0C0C' }}
    >
      <div className="flex flex-col items-center gap-10 sm:gap-12 md:gap-14 text-center">
        <FadeIn
          as="h2"
          y={40}
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Get in touch
        </FadeIn>
        <FadeIn delay={0.1} y={20}>
          <ContactButton />
        </FadeIn>
        <FadeIn
          delay={0.2}
          y={20}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full max-w-3xl"
        >
          {CONTACT_LINKS.map(({ label, value, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex items-center gap-4 rounded-full border border-[#D7E2EA]/15 bg-[#121317] pl-2.5 pr-6 py-2.5 text-left transition-colors duration-300 hover:border-[#D7E2EA]/50"
            >
              <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#D7E2EA]/10 text-[#D7E2EA] transition-colors duration-300 group-hover:bg-[#D7E2EA] group-hover:text-[#0C0C0C]">
                <Icon className="text-lg sm:text-xl" aria-hidden />
              </span>
              {value ? (
                <span className="flex min-w-0 flex-col">
                  <span className="text-[#D7E2EA]/50 font-light uppercase tracking-wider text-[11px] sm:text-xs">
                    {label}
                  </span>
                  <span className="text-[#D7E2EA] font-medium text-sm sm:text-base truncate">{value}</span>
                </span>
              ) : (
                <span className="text-[#D7E2EA] font-medium tracking-wide text-sm sm:text-base">
                  {label}
                </span>
              )}
            </a>
          ))}
        </FadeIn>
      </div>
      <div className="mt-20 sm:mt-28 flex flex-col sm:flex-row items-center justify-between gap-4 sm:pr-20 border-t border-[#D7E2EA]/15 pt-6 text-[#D7E2EA]/60 font-light text-sm uppercase tracking-wider">
        <p>© {new Date().getFullYear()} {PROFILE.name}</p>
        <div className="flex gap-6">
          {PROFILE.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="normal-case tracking-normal text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
