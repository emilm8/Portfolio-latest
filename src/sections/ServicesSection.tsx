import FadeIn from '../components/FadeIn';
import { EXPERIENCE } from '../data/profile';

export default function ServicesSection() {
  return (
    <section
      id="experience"
      className="relative bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
      style={{ background: '#FFFFFF' }}
    >
      <FadeIn
        as="h2"
        y={40}
        className="font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)', color: '#0C0C0C' }}
      >
        Experience
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {EXPERIENCE.map((s, i) => (
          <FadeIn
            key={s.title}
            delay={i * 0.1}
            className="flex items-start gap-6 sm:gap-10 md:gap-14 py-8 sm:py-10 md:py-12"
            style={{
              borderTop: i === 0 ? '1px solid rgba(12, 12, 12, 0.15)' : undefined,
              borderBottom: '1px solid rgba(12, 12, 12, 0.15)',
              color: '#0C0C0C',
            }}
          >
            <span
              className="font-black leading-none flex-shrink-0"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)', color: '#0C0C0C' }}
            >
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-2 sm:gap-3 pt-1 sm:pt-2 md:pt-3">
              <h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}>
                {s.title}
              </h3>
              <span
                className="font-medium uppercase tracking-wider"
                style={{ fontSize: 'clamp(0.7rem, 1.1vw, 0.9rem)', opacity: 0.45 }}
              >
                {s.meta}
              </span>
              <p
                className="font-light leading-relaxed max-w-2xl"
                style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
              >
                {s.description}
              </p>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
