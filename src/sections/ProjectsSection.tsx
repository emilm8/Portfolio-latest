import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import caffecinoHero from '../assets/caffecino/hero.jpg';
import caffecinoProduct1 from '../assets/caffecino/product1.jpg';
import caffecinoProduct2 from '../assets/caffecino/product2.jpg';
import monaarteHero from '../assets/monaarte/hero.jpeg';
import monaarteSlide2 from '../assets/monaarte/slide2.jpeg';
import monaarteSlide3 from '../assets/monaarte/slide3.jpeg';
import monaarteP1 from '../assets/monaarte/p1.png';
import monaarteP2 from '../assets/monaarte/p2.png';
import monaarteP3 from '../assets/monaarte/p3.png';
import monaarteP4 from '../assets/monaarte/p4.png';
import defneLandscape from '../assets/defne/landscape.jpg';
import defneUrban from '../assets/defne/urban.jpg';
import defneHotel from '../assets/defne/hotel.jpg';
import babilHero from '../assets/babil/hero.jpg';
import babilSolutions from '../assets/babil/solutions.jpg';
import babilProcess from '../assets/babil/process.jpg';
import chinawuDashboard from '../assets/chinawu/dashboard.jpg';
import chinawuOrders from '../assets/chinawu/orders.jpg';
import chinawuReport from '../assets/chinawu/report.jpg';
import hanimeliHero from '../assets/hanimeli/hero.jpg';
import hanimeliMenu from '../assets/hanimeli/menu.jpg';
import hanimeliSteps from '../assets/hanimeli/steps.jpg';
import cinemaHero from '../assets/cinema/hero.jpg';
import cinemaMovies from '../assets/cinema/movies.jpg';
import cinemaDetail from '../assets/cinema/detail.jpg';
import servicesCrm from '../assets/services/crm.jpg';
import servicesSeo from '../assets/services/seo.jpg';
import servicesAds from '../assets/services/ads.jpg';

const img = (id: string) =>
  `https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F${id}.png&w=1280&q=85`;

type Project = {
  name: string;
  category: string;
  description: string;
  /** Live site; when missing the card has no "Live Project" button. */
  href?: string;
  /** Button text, "Live Project" by default. */
  linkLabel?: string;
  col1: [string, string];
  col2: string;
  /** Optional product shots shown as a row in the bottom-left slot instead of col1[1]. */
  products?: string[];
};

// Placeholder image sets (from the original design) reused across projects.
const IMAGE_SETS: { col1: [string, string]; col2: string }[] = [
  {
    col1: [
      img('hf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db'),
      img('hf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8'),
    ],
    col2: img('hf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327'),
  },
  {
    col1: [
      img('hf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f'),
      img('hf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1'),
    ],
    col2: img('hf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea'),
  },
  {
    col1: [
      img('hf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f'),
      img('hf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b'),
    ],
    col2: img('hf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee'),
  },
];

const PROJECT_INFO: {
  name: string;
  href?: string;
  linkLabel?: string;
  category?: string;
  description: string;
  images?: { col1: [string, string]; col2: string; products?: string[] };
}[] = [
  {
    name: 'QR Menu Website',
    href: 'https://caffecino.az/',
    description: 'A sleek and interactive portfolio showcasing my front-end projects.',
    images: {
      col1: [caffecinoProduct1, caffecinoProduct2],
      col2: caffecinoHero,
    },
  },
  {
    name: 'Architecture & Interior Design',
    href: 'https://monaarte.az/',
    description:
      'Corporate website for an architecture and interior design studio, featuring services, a product catalog, and a blog.',
    images: {
      col1: [monaarteSlide2, monaarteSlide3],
      col2: monaarteHero,
      products: [monaarteP1, monaarteP2, monaarteP3, monaarteP4],
    },
  },
  {
    name: 'Supply & Project Solutions',
    href: 'https://defnegroup.com/en',
    description:
      'Multilingual corporate website for a supply and project solutions company, featuring product groups, solutions, catalogs, and a quote request system.',
    images: {
      col1: [defneUrban, defneHotel],
      col2: defneLandscape,
    },
  },
  {
    name: 'CRM, SEO & Google Ads',
    category: 'crm · seo · google ads',
    href: '/demo/crm-seo-ads.html',
    linkLabel: 'View Demo',
    description:
      'Management of CRM panels, SEO optimization and Google Ads campaigns — growing organic traffic, leads and conversions for clients.',
    images: {
      col1: [servicesSeo, servicesAds],
      col2: servicesCrm,
    },
  },
  {
    name: 'Environmental & Kitchen Solutions',
    href: 'https://babil-atik-yag-v2.vercel.app/',
    description:
      'Corporate website for an environmental, kitchen, hygiene and safety services company, with solution pages, a product catalog, and quote and service request flows.',
    images: {
      col1: [babilSolutions, babilProcess],
      col2: babilHero,
    },
  },
  {
    name: 'CRM, Accounting & Order Management Panel',
    href: 'https://chinawu.vercel.app/',
    description:
      'CRM and accounting panel for a China sourcing company to manage orders, products, customers, factories, expenses, invoices, and financial reports.',
    images: {
      col1: [chinawuOrders, chinawuReport],
      col2: chinawuDashboard,
    },
  },
  {
    name: 'Home Food Ordering',
    href: 'https://hanimeliv2.vercel.app/',
    description:
      'Online ordering website for homemade food with a categorized menu, shopping cart, and one-tap order sending via WhatsApp.',
    images: {
      col1: [hanimeliSteps, hanimeliMenu],
      col2: hanimeliHero,
    },
  },
  {
    name: 'Cinema Website',
    href: 'https://park-cinema-ten.vercel.app/',
    description:
      'Multilingual cinema website with a movie slider, filterable now-showing list, schedules, and movie detail pages with trailers.',
    images: {
      col1: [cinemaHero, cinemaDetail],
      col2: cinemaMovies,
    },
  },
];

const PROJECTS: Project[] = PROJECT_INFO.map(({ images, ...p }, i) => ({
  ...p,
  category: p.category ?? (p.href ? new URL(p.href, window.location.origin).hostname : ''),
  ...(images ?? IMAGE_SETS[i % IMAGE_SETS.length]),
}));

const CARD_RADIUS = 'rounded-[28px] sm:rounded-[44px] md:rounded-[56px]';
const IMG_RADIUS = 'rounded-[18px] sm:rounded-[32px] md:rounded-[44px]';

// Each stacked card sits a little lower than the previous one so their edges peek out.
const STACK_STEP = 10;

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.02;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const isLast = index === total - 1;

  return (
    <div
      className={`sticky flex justify-center ${isLast ? '' : 'mb-[28vh]'}`}
      style={{ top: `calc(4.5rem + ${index * STACK_STEP}px)` }}
    >
      <motion.article
        className={`relative w-full max-w-7xl origin-top border-2 border-[#D7E2EA] p-3 sm:p-6 md:p-8 ${CARD_RADIUS}`}
        style={{ scale, background: '#0C0C0C' }}
      >
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-6 mb-3 sm:mb-6 md:mb-8 px-2 sm:px-3 pt-1 sm:pt-0">
          <div className="flex items-end gap-3 sm:gap-6 md:gap-8 min-w-0">
            <span
              className="hero-heading font-black leading-none shrink-0"
              style={{ fontSize: 'clamp(2.5rem, 9vw, 130px)' }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
            <div className="flex flex-col gap-1 pb-1 sm:pb-2 md:pb-3 min-w-0">
              <span className="text-[#D7E2EA]/60 font-light lowercase tracking-wider text-[11px] sm:text-sm md:text-base truncate">
                {project.category}
              </span>
              <h3
                className="text-[#D7E2EA] font-medium uppercase leading-tight"
                style={{ fontSize: 'clamp(1rem, 2.4vw, 2.2rem)' }}
              >
                {project.name}
              </h3>
              <p
                className="hidden sm:block text-[#D7E2EA]/60 font-light leading-snug max-w-xl line-clamp-2"
                style={{ fontSize: 'clamp(0.8rem, 1.1vw, 1rem)' }}
              >
                {project.description}
              </p>
            </div>
          </div>
          <div className="sm:pb-2 md:pb-3 shrink-0">
            {project.href && <LiveProjectButton href={project.href} label={project.linkLabel} />}
          </div>
        </div>

        {/* Image grid: main image on top on mobile, 2 + 3 columns on larger screens.
            Its height follows the viewport height so the whole card always fits on screen. */}
        <div className="grid grid-cols-2 sm:grid-cols-5 sm:grid-rows-[minmax(0,2fr)_minmax(0,3fr)] gap-2 sm:gap-4 sm:h-[max(220px,min(36vw,calc(100svh-28rem),560px))]">
          <img
            src={project.col2}
            alt={`${project.name} main preview`}
            loading="lazy"
            className={`col-span-2 sm:col-span-3 sm:col-start-3 sm:row-start-1 sm:row-span-2 w-full min-h-0 h-[46vw] max-h-[260px] sm:max-h-none sm:h-full object-cover object-top bg-[#16181D] ${IMG_RADIUS}`}
          />
          <img
            src={project.col1[0]}
            alt={`${project.name} preview 1`}
            loading="lazy"
            className={`sm:col-span-2 sm:col-start-1 sm:row-start-1 w-full min-h-0 h-[26vw] max-h-[150px] sm:max-h-none sm:h-full object-cover object-top bg-[#16181D] ${IMG_RADIUS}`}
          />
          {project.products ? (
            <div
              className={`sm:col-span-2 sm:col-start-1 sm:row-start-2 w-full min-h-0 h-[26vw] max-h-[150px] sm:max-h-none sm:h-full flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-5 bg-[#F3EEE6] ${IMG_RADIUS}`}
            >
              {project.products.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${project.name} product ${i + 1}`}
                  loading="lazy"
                  className="min-w-0 flex-1 h-[80%] object-contain"
                />
              ))}
            </div>
          ) : (
            <img
              src={project.col1[1]}
              alt={`${project.name} preview 2`}
              loading="lazy"
              className={`sm:col-span-2 sm:col-start-1 sm:row-start-2 w-full min-h-0 h-[26vw] max-h-[150px] sm:max-h-none sm:h-full object-cover object-top bg-[#16181D] ${IMG_RADIUS}`}
            />
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 sm:-mt-12 md:-mt-14 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading font-black uppercase leading-none tracking-tight text-center mb-12 sm:mb-16 md:mb-20"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Projects
      </FadeIn>

      <div ref={containerRef} className="pb-4">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} total={PROJECTS.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
