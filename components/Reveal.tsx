"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

type Props = HTMLMotionProps<"div"> & { delay?: number; y?: number; as?: "div" | "li" | "p" | "span" };

/** A quiet fade as content scrolls into view. Restraint over spectacle. */
export function Reveal({ delay = 0, y = 12, children, as = "div", ...rest }: Props) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      initial={reduce ? false : { opacity: 0, y: Math.min(y, 14) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Headline lines, one per row, fading in together. */
export function MaskLines({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  animateOnMount = false,
}: {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  animateOnMount?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      className={`block ${className}`}
      initial={reduce ? false : { opacity: 0, y: 8 }}
      {...(animateOnMount ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" } })}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {lines.map((line, i) => (
        <span key={i} className={`block ${lineClassName}`}>
          {line}
        </span>
      ))}
    </motion.span>
  );
}
