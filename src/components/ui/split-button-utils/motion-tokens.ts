export const motionTokens = {
  duration: {
    instant: 0.08,
    fast: 0.16,
    standard: 0.24,
  },
  ease: {
    standard: [0.22, 1, 0.36, 1] as const,
    enter: [0.16, 1, 0.3, 1] as const,
  },
  spring: {
    snappy: { type: "spring" as const, stiffness: 520, damping: 32, mass: 0.7 },
    morph: { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.8 },
  },
  stagger: {
    char: 0.012,
  },
  blur: {
    subtle: 3,
    soft: 5,
  },
};
