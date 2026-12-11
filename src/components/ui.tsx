import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ArrowUpRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M3 11L11 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M4.2 3H11V9.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

export function ArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      <path d="M7.4 1.4L13 7L7.4 12.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
    </svg>
  );
}

/* ---------------------------------------------------------------- Reveal */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-6% 0px -10% 0px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------- MaskLines */
const motionTags = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  div: motion.div,
};

export function MaskLines({
  lines,
  className,
  delay = 0,
  stagger = 0.09,
  as: Tag = 'h2',
  duration = 1,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
  duration?: number;
}) {
  const reduce = useReducedMotion();
  const MotionTag = motionTags[Tag];
  /* .line-masks evita o colapso de margens entre as linhas mascaradas, para o
     respiro do mask não alterar o entrelinhas do título */
  const cls = className ? `line-masks ${className}` : 'line-masks';

  if (reduce) {
    const Plain = Tag;
    return (
      <Plain className={cls}>
        {lines.map((line, i) => (
          <span className="line-mask" key={i}>
            <span>{line}</span>
          </span>
        ))}
      </Plain>
    );
  }

  return (
    <MotionTag
      className={cls}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-10% 0px -12% 0px' }}
      variants={{
        hidden: {},
        show: { transition: { delayChildren: delay, staggerChildren: stagger } },
      }}
    >
      {lines.map((line, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            variants={{
              hidden: { y: '115%' },
              show: { y: '0%', transition: { duration, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/* --------------------------------------------------------------- Counter */
export function Counter({
  to,
  pad = false,
  duration = 1.7,
}: {
  to: number;
  pad?: boolean;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const [value, setValue] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduce]);

  const text = pad ? String(value).padStart(2, '0') : String(value);
  return <span ref={ref}>{text}</span>;
}

/* --------------------------------------------------------- ScrollProgress */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.25 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/* ---------------------------------------------------------------- Button */
type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost';
  target?: string;
  ariaLabel?: string;
};

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  target,
  ariaLabel,
}: ButtonProps) {
  const content = (
    <>
      <span className="btn__label">{children}</span>
      <span className="btn__arrow">
        <ArrowUpRight />
      </span>
    </>
  );
  const cls = `btn btn--${variant}`;

  if (href) {
    return (
      <a
        className={cls}
        href={href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        aria-label={ariaLabel}
      >
        {content}
      </a>
    );
  }
  return (
    <button className={cls} onClick={onClick} type="button" aria-label={ariaLabel}>
      {content}
    </button>
  );
}

/* ------------------------------------------------------------------- Pill */
export function Pill({ index, children }: { index: string; children: ReactNode }) {
  return (
    <span className="pill">
      <span className="pill__num">{index}</span>
      {children}
    </span>
  );
}
