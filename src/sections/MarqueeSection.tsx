import { useEffect, useMemo, useRef, useState } from 'react';
import caffecinoHero from '../assets/caffecino/hero.jpg';
import caffecinoProduct1 from '../assets/caffecino/product1.jpg';
import caffecinoProduct2 from '../assets/caffecino/product2.jpg';
import caffecinoSite from '../assets/caffecino/site-hero.jpg';
import caffecinoCategories from '../assets/caffecino/site-categories.jpg';
import monaarteHero from '../assets/monaarte/hero.jpeg';
import monaarteSlide2 from '../assets/monaarte/slide2.jpeg';
import monaarteSlide3 from '../assets/monaarte/slide3.jpeg';
import defneLandscape from '../assets/defne/landscape.jpg';
import defneUrban from '../assets/defne/urban.jpg';
import defneHotel from '../assets/defne/hotel.jpg';
import babilHero from '../assets/babil/hero.jpg';
import chinawuDashboard from '../assets/chinawu/dashboard.jpg';
import chinawuReport from '../assets/chinawu/report.jpg';
import hanimeliHero from '../assets/hanimeli/hero.jpg';
import hanimeliMenu from '../assets/hanimeli/menu.jpg';

// High-resolution images from the portfolio projects.
const IMAGES = [
  caffecinoHero,
  caffecinoProduct1,
  caffecinoProduct2,
  monaarteHero,
  monaarteSlide2,
  monaarteSlide3,
  defneLandscape,
  defneUrban,
  defneHotel,
  babilHero,
  chinawuDashboard,
  chinawuReport,
  hanimeliHero,
  hanimeliMenu,
];

const GAP = 12;
const triple = (arr: string[]) => [...arr, ...arr, ...arr];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function Tile({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className="w-[var(--tile)] aspect-[14/9] rounded-2xl object-cover object-top flex-shrink-0 bg-[#16181D]"
    />
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);
  // Random order on every visit; each row gets half of the images.
  const [row1, row2] = useMemo(() => {
    const mixed = shuffle(IMAGES);
    const half = Math.ceil(mixed.length / 2);
    // Caffecino screenshots lead each row so they are always on screen.
    return [
      [caffecinoSite, ...mixed.slice(0, half)],
      [caffecinoCategories, ...mixed.slice(half)],
    ];
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const sectionTop = el.getBoundingClientRect().top + window.scrollY;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className="pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden [--tile:260px] sm:[--tile:360px] md:[--tile:420px]" style={{ background: '#0C0C0C' }}>
      <div className="flex flex-col gap-3">
        <div
          className="flex gap-3 w-max"
          // Row 1 travels right, so start it one full set to the left to avoid an empty gap.
          style={{
            marginLeft: `calc(${row1.length} * (var(--tile) + ${GAP}px) * -1)`,
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {triple(row1).map((src, i) => (
            <Tile key={`r1-${i}`} src={src} />
          ))}
        </div>
        <div
          className="flex gap-3 w-max"
          style={{ transform: `translateX(${-(offset - 200)}px)`, willChange: 'transform' }}
        >
          {triple(row2).map((src, i) => (
            <Tile key={`r2-${i}`} src={src} />
          ))}
        </div>
      </div>
    </section>
  );
}
