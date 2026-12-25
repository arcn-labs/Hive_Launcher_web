"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ChevronDown, Download } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Arch,
  detectPlatform,
  findAsset,
  GitHubRelease,
  LINUX_FORMATS,
  pickPrimaryInstaller,
  RELEASES_URL,
  WINDOWS_FORMATS,
} from "@/lib/releases";
import { cn } from "@/lib/utils";

interface HeroDownloadButtonProps {
  release: GitHubRelease | null;
}

interface MenuRowProps {
  label: string;
  matcher: (name: string) => boolean;
  release: GitHubRelease | null;
  detectedArch: Arch;
}

function HoverChipMenuRow({ label, matcher, release, detectedArch }: MenuRowProps) {
  const [hovered, setHovered] = useState(false);
  const amd = findAsset(release, matcher, "amd64");
  const arm = findAsset(release, matcher, "arm64");
  const primary = findAsset(release, matcher, detectedArch);
  const fallback = release?.html_url ?? RELEASES_URL;
  const mainHref = primary?.browser_download_url ?? fallback;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative flex items-center justify-between gap-3 overflow-hidden rounded-lg px-3 py-2 text-left text-[13.5px] font-medium text-white transition-colors hover:bg-surface-elevated"
    >
      <a href={mainHref} className="flex-1 text-white">
        {label}
      </a>

      <AnimatePresence mode="wait" initial={false}>
        {hovered ? (
          <motion.div
            key="chips"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-1"
          >
            <a
              href={amd?.browser_download_url ?? fallback}
              className={cn(
                "inline-flex h-6 items-center gap-0.5 rounded-md border px-2 font-mono text-[10.5px] font-semibold transition-colors",
                detectedArch === "amd64"
                  ? "border-accent-yellow/50 bg-accent-yellow/10 text-accent-yellow hover:bg-accent-yellow hover:text-black"
                  : "border-[#444] bg-[#2f2f2f] text-white hover:border-white hover:bg-white hover:text-black",
              )}
            >
              x64 <ArrowDown className="h-2.5 w-2.5" />
            </a>
            <a
              href={arm?.browser_download_url ?? fallback}
              className={cn(
                "inline-flex h-6 items-center gap-0.5 rounded-md border px-2 font-mono text-[10.5px] font-semibold transition-colors",
                detectedArch === "arm64"
                  ? "border-accent-yellow/50 bg-accent-yellow/10 text-accent-yellow hover:bg-accent-yellow hover:text-black"
                  : "border-[#444] bg-[#2f2f2f] text-white hover:border-white hover:bg-white hover:text-black",
              )}
            >
              ARM64 <ArrowDown className="h-2.5 w-2.5" />
            </a>
          </motion.div>
        ) : (
          <motion.span
            key="tag"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.14 }}
            className="font-mono text-[11px] text-muted-ink"
          >
            x64 / ARM64
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export function HeroDownloadButton({ release }: HeroDownloadButtonProps) {
  const [detected, setDetected] = useState<{ os: "windows" | "linux" | "macos"; arch: Arch }>({
    os: "windows",
    arch: "amd64",
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    detectPlatform().then(setDetected);
  }, []);

  const rec = pickPrimaryInstaller(release, detected);
  const winAmd = findAsset(release, WINDOWS_FORMATS[0].match, "amd64");
  const winArm = findAsset(release, WINDOWS_FORMATS[0].match, "arm64");
  const fallback = release?.html_url ?? RELEASES_URL;

  return (
    <div
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div
        className={cn(
          "inline-flex items-stretch overflow-hidden rounded-[10px] border bg-white text-black transition-colors",
          open ? "border-[#ececec] bg-[#ececec]" : "border-white",
        )}
      >
        <a
          href={rec.url}
          className="inline-flex items-center gap-2.5 whitespace-nowrap py-3 pl-5 pr-4 text-sm font-semibold tracking-[0.01em] text-black transition-colors hover:bg-black/5"
        >
          <Download className="h-4 w-4" />
          <span>{rec.label}</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Show other platforms"
          className="inline-flex items-center justify-center border-l border-black/15 px-3 text-[#333] transition-colors hover:bg-black/5 hover:text-black"
        >
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown className="h-3.5 w-3.5" />
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2.5"
          >
            <div className="min-w-[262px] rounded-xl border border-border-hairline bg-[#141414] p-1.5 shadow-[0_24px_50px_rgba(0,0,0,0.75)]">
              <div className="px-2.5 pb-1 pt-1.5 text-left text-[10.5px] font-semibold uppercase tracking-[0.08em] text-dim-ink">
                Linux
              </div>
              {LINUX_FORMATS.map((fmt) => (
                <HoverChipMenuRow
                  key={fmt.key}
                  label={`Linux ${fmt.key === "deb" ? ".deb" : fmt.key === "rpm" ? ".rpm" : fmt.label}`}
                  matcher={fmt.match}
                  release={release}
                  detectedArch={detected.arch}
                />
              ))}

              <div className="mx-1.5 my-1.5 h-px bg-border-subtle" />

              <div className="px-2.5 pb-1 pt-1 text-left text-[10.5px] font-semibold uppercase tracking-[0.08em] text-dim-ink">
                Windows
              </div>
              <a
                href={winAmd?.browser_download_url ?? fallback}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-surface-elevated"
              >
                <span>Windows x64</span>
                <span className="font-mono text-[11px] text-muted-ink">.exe</span>
              </a>
              <a
                href={winArm?.browser_download_url ?? fallback}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium text-white transition-colors hover:bg-surface-elevated"
              >
                <span>Windows ARM64</span>
                <span className="font-mono text-[11px] text-muted-ink">.exe</span>
              </a>

              <div className="mx-1.5 my-1.5 h-px bg-border-subtle" />

              <Link
                href="/download"
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium text-accent-yellow transition-colors hover:bg-surface-elevated"
              >
                <span>All downloads</span>
                <span className="font-mono text-[11px]">&rarr;</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
