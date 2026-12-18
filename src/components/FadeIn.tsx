import { motion } from 'framer-motion';
import type { CSSProperties, ElementType, ReactNode } from 'react';

type FadeInProps = {
  children?: ReactNode;
  as?: ElementType;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  [key: string]: unknown;
};

// Cache motion components so each element type is created only once.
const motionCache = new Map<ElementType, ElementType>();
function getMotion(as: ElementType): ElementType {
  let comp = motionCache.get(as);
  if (!comp) {
    comp = motion.create(as as never) as unknown as ElementType;
    motionCache.set(as, comp);
  }
  return comp;
}

export default function FadeIn({
  children,
  as = 'div',
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  style,
  ...rest
}: FadeInProps) {
  const MotionComp = getMotion(as);
  return (
    <MotionComp
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      {...rest}
    >
      {children}
    </MotionComp>
  );
}
