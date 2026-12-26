"use client";

import * as React from "react";

export type MaskButtonMask = "nature" | "urban" | "forest";
export type MaskButtonVariant = "primary" | "secondary";
export type MaskButtonSize = "sm" | "md" | "lg";

export type MaskButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  mask?: MaskButtonMask;
  variant?: MaskButtonVariant;
  size?: MaskButtonSize;
};

const MASK_ASSETS: Record<MaskButtonMask, string> = {
  nature:
    "https://cdn.21st.dev/assets/localized/7553e2e81c1db164045f012818048daa5d89f1d8dfc1c6fa19f2771153ef5c65.png",
  urban:
    "https://cdn.21st.dev/assets/localized/841aa7000857f65ecbfcfe6d33d3b3bf2d50efedf8d72917027def38f3d79570.png",
  forest:
    "https://cdn.21st.dev/assets/localized/81c9867f906a33633679ecdb90fc3063b8ebc1bfa1a5a02c6dd8bb539552d5da.png",
};

const maskConfig: Record<
  MaskButtonMask,
  { sizeClass: string; rest: string; hover: string }
> = {
  nature: {
    sizeClass: "[mask-size:2300%_100%] [-webkit-mask-size:2300%_100%]",
    rest: "animate-mask-nature-out",
    hover: "group-hover:animate-mask-nature-in group-focus-visible:animate-mask-nature-in",
  },
  urban: {
    sizeClass: "[mask-size:3000%_100%] [-webkit-mask-size:3000%_100%]",
    rest: "animate-mask-urban-out",
    hover: "group-hover:animate-mask-urban-in group-focus-visible:animate-mask-urban-in",
  },
  forest: {
    sizeClass: "[mask-size:7100%_100%] [-webkit-mask-size:7100%_100%]",
    rest: "animate-mask-forest-out",
    hover: "group-hover:animate-mask-forest-in group-focus-visible:animate-mask-forest-in",
  },
};

const REDUCED_MOTION_FILL =
  "motion-reduce:animate-none motion-reduce:group-hover:animate-none motion-reduce:group-focus-visible:animate-none motion-reduce:[mask-position:0_0] motion-reduce:[-webkit-mask-position:0_0] motion-reduce:group-hover:[mask-position:100%_0] motion-reduce:group-hover:[-webkit-mask-position:100%_0] motion-reduce:group-focus-visible:[mask-position:100%_0] motion-reduce:group-focus-visible:[-webkit-mask-position:100%_0]";

const fillVariant: Record<MaskButtonVariant, string> = {
  primary: "bg-white text-black",
  secondary: "bg-[#f5c842] text-black",
};

const sizeClasses: Record<MaskButtonSize, string> = {
  sm: "min-h-9 px-4 text-[13px] rounded-[8px] gap-2",
  md: "min-h-[44px] px-6 text-sm rounded-[10px] gap-2.5",
  lg: "min-h-12 px-7 text-base rounded-[12px] gap-2.5",
};

const BUTTON_CLASS =
  "group relative isolate inline-flex cursor-pointer items-center justify-center overflow-hidden border border-[#333333] bg-[#1a1a1a] font-semibold text-white whitespace-nowrap select-none outline-none [-webkit-tap-highlight-color:transparent] transition-transform duration-100 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f5c842] enabled:active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none";

const FILL_BASE =
  "absolute inset-0 z-[1] flex items-center justify-center gap-2.5 [mask-repeat:no-repeat] [-webkit-mask-repeat:no-repeat] [mask-image:var(--mask-img)] [-webkit-mask-image:var(--mask-img)]";

const MaskButton = React.forwardRef<HTMLButtonElement, MaskButtonProps>(
  ({ className, children, mask = "nature", variant = "primary", size = "md", ...props }, ref) => {
    const cfg = maskConfig[mask];

    return (
      <button
        ref={ref}
        type="button"
        data-mask={mask}
        data-variant={variant}
        data-size={size}
        className={`${BUTTON_CLASS} ${sizeClasses[size]} ${className ?? ""}`}
        {...props}
      >
        <span className="relative z-0 inline-flex items-center gap-2.5">{children}</span>
        <span
          className={`${FILL_BASE} ${fillVariant[variant]} ${cfg.sizeClass} ${cfg.rest} ${cfg.hover} ${REDUCED_MOTION_FILL}`}
          style={{ "--mask-img": `url("${MASK_ASSETS[mask]}")` } as React.CSSProperties}
          aria-hidden="true"
        >
          {children}
        </span>
      </button>
    );
  },
);
MaskButton.displayName = "MaskButton";

export { MaskButton };
export default MaskButton;
