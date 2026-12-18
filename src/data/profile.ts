export const PROFILE = {
  name: 'Emil Mammadov',
  firstName: 'emil',
  role: 'Fullstack Web Developer',
  heroTagline: 'a fullstack web developer bringing ideas to life through clean code and modern design',
  bio:
    'I’m Emil Mammadov, a Fullstack Web Developer passionate about building modern, functional, and user-friendly web applications. Skilled in React, Tailwind CSS, Node.js, MongoDB and PHP, I create responsive interfaces and powerful back-end systems. I love turning ideas into interactive digital experiences that are clean, efficient, and engaging. Always learning, always building.',
  skills: ['React', 'Node.js', 'HTML', 'Tailwind', 'Design', 'Photography', 'PHP', 'JavaScript', 'XML, JSON', 'jQuery'],
  whatsapp:
    'https://wa.me/994517406200?text=Hello%20Emil!%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20get%20in%20touch.',
  // Shown in the "Get in touch" section; leave empty to hide.
  phone: '+994 51 740 62 00',
  email: 'emilmammadovdev@gmail.com',
  cv: 'https://portfolio-red-six-slnkj3xp5f.vercel.app/cv.pdf',
  certificates: 'https://portfolio-red-six-slnkj3xp5f.vercel.app/certificates.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/emil-mammadov-1156a7264' },
    { label: 'GitHub', href: 'https://github.com/emilm8' },
  ],
};

export type Experience = { title: string; meta: string; description: string };

export const EXPERIENCE: Experience[] = [
  {
    title: 'Bachelor in Economy',
    meta: 'Education · Akdeniz University · 2019 – 2023',
    description: 'Bachelor’s degree in Economy.',
  },
  {
    title: 'International Language School',
    meta: 'Education · New College Group, UK, Manchester · 2022',
    description: 'International language programme in Manchester, United Kingdom.',
  },
  {
    title: 'Full Stack Developer',
    meta: 'Education · Div Academy · 2023 – 2025',
    description: 'Full stack web development training covering front-end and back-end technologies.',
  },
  {
    title: 'Frontend Developer Intern',
    meta: 'Experience · OK Media',
    description:
      'Gained hands-on experience in a professional team environment, contributing to web projects and strengthening practical front-end and back-end skills.',
  },
  {
    title: 'Frontend Developer',
    meta: 'ASEL Kredit BOKT / MMC – ALPARA Online · 2023 – 2024',
    description:
      'Collaborated in a team to develop the frontend of the ALPARA online credit platform, building responsive, high-performance interfaces with HTML, Tailwind CSS, JavaScript and React.js.',
  },
  {
    title: 'Freelance Developer',
    meta: 'Remote · 2024 – Present',
    description:
      'Created modern websites and brand identities for global clients, working closely with developers and entrepreneurs.',
  },
];
