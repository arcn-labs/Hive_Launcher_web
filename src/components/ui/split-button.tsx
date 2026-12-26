"use client";

import {
  isValidElement,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import * as DropdownPrimitive from "@radix-ui/react-dropdown-menu";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import type { TargetAndTransition } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { motionTokens } from "@/components/ui/split-button-utils/motion-tokens";
import styles from "@/components/ui/split-button-utils/split-button.module.css";

export interface SplitButtonAction {
  label: string;
  onSelect?: () => void;
  disabled?: boolean;
  destructive?: boolean;
  icon?: ReactNode;
}

export interface SplitButtonProps {
  label: string;
  actions: SplitButtonAction[];
  onClick?: () => void;
  disabled?: boolean;
  icon?: ReactNode;
  variant?: "primary" | "secondary";
  openOnHover?: boolean;
}

const rest: TargetAndTransition = {
  opacity: 1,
  y: 0,
  scale: 1,
  filter: "blur(0px)",
};
const fadeIn: TargetAndTransition = { ...rest, opacity: 0 };
const fadeOut: TargetAndTransition = {
  opacity: 0,
  transition: { duration: motionTokens.duration.instant },
};
const glyphIn: TargetAndTransition = {
  opacity: 0,
  y: 5,
  filter: `blur(${motionTokens.blur.soft}px)`,
};
const glyphOut: TargetAndTransition = {
  opacity: 0,
  y: -4,
  filter: `blur(${motionTokens.blur.subtle}px)`,
  transition: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.standard],
  },
};
const iconIn: TargetAndTransition = {
  opacity: 0,
  scale: 0.6,
  filter: `blur(${motionTokens.blur.subtle}px)`,
};
const iconOut: TargetAndTransition = {
  ...iconIn,
  transition: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.standard],
  },
};
const iconEnter = {
  ...motionTokens.spring.snappy,
  opacity: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.enter],
  },
  filter: {
    duration: motionTokens.duration.fast,
    ease: [...motionTokens.ease.enter],
  },
} as const;

function iconKey(node: ReactNode): string {
  if (!isValidElement(node)) {
    return node == null || typeof node === "boolean" ? "" : String(node);
  }
  const type = node.type as string | { displayName?: string; name?: string };
  return typeof type === "string"
    ? type
    : (type?.displayName ?? type?.name ?? "icon");
}

function useMorphWidth(
  content: RefObject<HTMLElement | null>,
  key: string,
  reduced: boolean,
) {
  const width = useMotionValue<number | "auto">("auto");
  const lastKey = useRef(key);
  const armedUntil = useRef(0);

  useLayoutEffect(() => {
    if (lastKey.current === key) return;
    lastKey.current = key;
    armedUntil.current = performance.now() + 700;
  }, [key]);

  useEffect(() => {
    const node = content.current;
    const slot = node?.parentElement;
    if (!node || !slot || typeof ResizeObserver === "undefined") return;
    let measured = false;
    const observer = new ResizeObserver(([entry]) => {
      const next = entry.contentRect.width;
      if (!next || !measured || reduced || performance.now() > armedUntil.current) {
        measured = next > 0;
        width.jump(next || "auto");
        delete slot.dataset.morphing;
        return;
      }
      slot.dataset.morphing = "";
      animate(width, next, {
        ...motionTokens.spring.morph,
        onComplete: () => {
          delete slot.dataset.morphing;
        },
      });
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [content, reduced, width]);

  return width;
}

type Glyph = { id: string; char: string; order: number };
const toGlyphs = (chars: string[], seq: number): Glyph[] =>
  chars.map((char, order) => ({ id: `${seq}:${order}`, char, order }));

function useGlyphs(text: string) {
  const [state, setState] = useState(() => ({
    text,
    seq: 0,
    glyphs: toGlyphs([...text], 0),
  }));
  if (state.text === text) return state.glyphs;
  const prev = [...state.text];
  const next = [...text];
  let start = 0;
  let end = 0;
  while (start < prev.length && start < next.length && prev[start] === next[start]) start++;
  while (
    end < prev.length - start &&
    end < next.length - start &&
    prev[prev.length - 1 - end] === next[next.length - 1 - end]
  ) {
    end++;
  }
  if (start < 2) start = 0;
  if (end < 2) end = 0;
  const seq = state.seq + 1;
  const glyphs = [
    ...state.glyphs.slice(0, start),
    ...toGlyphs(next.slice(start, next.length - end), seq),
    ...state.glyphs.slice(state.glyphs.length - end),
  ];
  setState({ text, seq, glyphs });
  return glyphs;
}

function MorphText({ text, reduced }: { text: string; reduced: boolean }) {
  const glyphs = useGlyphs(text);
  return (
    <span className={styles.glyphs}>
      <AnimatePresence mode="popLayout" initial={false}>
        {glyphs.map((glyph) => (
          <motion.span
            key={glyph.id}
            className={styles.glyph}
            layout={reduced ? false : "position"}
            layoutDependency={text}
            initial={reduced ? fadeIn : glyphIn}
            animate={rest}
            exit={reduced ? fadeOut : glyphOut}
            transition={
              reduced
                ? { duration: motionTokens.duration.instant }
                : {
                    duration: motionTokens.duration.standard,
                    ease: [...motionTokens.ease.enter],
                    delay: Math.min(glyph.order * motionTokens.stagger.char, 0.1),
                    layout: motionTokens.spring.morph,
                  }
            }
          >
            {glyph.char}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}

export function SplitButton({
  label,
  actions,
  onClick,
  disabled,
  icon,
  variant = "primary",
  openOnHover = false,
}: SplitButtonProps) {
  const reduced = useReducedMotion() ?? false;
  const groupRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLSpanElement>(null);
  const glyph = iconKey(icon);
  const width = useMorphWidth(contentRef, `${glyph}|${label}`, reduced);
  const [open, setOpen] = useState(false);
  const [centerOffset, setCenterOffset] = useState(0);
  const closeTimerRef = useRef<number | null>(null);

  const updateOffset = () => {
    if (!groupRef.current || !triggerRef.current) return;
    const g = groupRef.current.getBoundingClientRect();
    const t = triggerRef.current.getBoundingClientRect();
    // Shift from trigger's center to the full split button's center
    setCenterOffset(Math.round((g.left + g.width / 2) - (t.left + t.width / 2)));
  };

  const cancelClose = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleEnter = () => {
    if (!openOnHover || disabled) return;
    cancelClose();
    updateOffset();
    setOpen(true);
  };

  const handleLeave = () => {
    if (!openOnHover) return;
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => cancelClose, []);

  return (
    <DropdownPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        if (next) updateOffset();
        setOpen(next);
      }}
      modal={false}
    >
      <div
        ref={groupRef}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        className={[styles.group, variant === "secondary" ? styles.secondary : ""]
          .filter(Boolean)
          .join(" ")}
      >
        <button className={styles.primary} type="button" onClick={onClick} disabled={disabled}>
          <motion.span className={styles.primarySlot} style={{ width }} aria-hidden="true">
            <span ref={contentRef} className={styles.primaryContent}>
              {icon ? (
                <span className={styles.mainIcon}>
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={glyph}
                      className={styles.iconPhase}
                      initial={reduced ? fadeIn : iconIn}
                      animate={rest}
                      exit={reduced ? fadeOut : iconOut}
                      transition={
                        reduced ? { duration: motionTokens.duration.instant } : iconEnter
                      }
                    >
                      {icon}
                    </motion.span>
                  </AnimatePresence>
                </span>
              ) : null}
              <MorphText text={label} reduced={reduced} />
            </span>
          </motion.span>
          <span className={styles.srOnly} aria-live="polite">
            {label}
          </span>
        </button>
        <DropdownPrimitive.Trigger
          ref={triggerRef}
          className={styles.trigger}
          type="button"
          aria-label={`${label} more actions`}
          disabled={disabled}
        >
          <ChevronDown
            className={styles.chevron}
            size={15}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </DropdownPrimitive.Trigger>
      </div>
      <DropdownPrimitive.Portal>
        <DropdownPrimitive.Content
          className={styles.menu}
          sideOffset={8}
          align="center"
          alignOffset={centerOffset}
          collisionPadding={12}
          loop
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          onCloseAutoFocus={(e) => e.preventDefault()}
        >
          {actions.map((action, index) => (
            <DropdownPrimitive.Item
              key={action.label}
              className={[styles.item, action.destructive ? styles.destructive : ""]
                .filter(Boolean)
                .join(" ")}
              style={{ "--i": index } as CSSProperties}
              disabled={action.disabled}
              onSelect={action.onSelect}
            >
              {action.icon ? (
                <span className={styles.icon} aria-hidden="true">
                  {action.icon}
                </span>
              ) : null}
              {action.label}
            </DropdownPrimitive.Item>
          ))}
        </DropdownPrimitive.Content>
      </DropdownPrimitive.Portal>
    </DropdownPrimitive.Root>
  );
}

export default SplitButton;
