"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ChevronDown, Sparkles, Terminal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  Arch,
  detectPlatform,
  FALLBACK_RELEASES,
  fetchGitHubReleases,
  findAsset,
  FormatSpec,
  GitHubRelease,
  LINUX_FORMATS,
  RELEASES_URL,
  WINDOWS_FORMATS,
} from "@/lib/releases";
import { cn } from "@/lib/utils";

function FormatRow({
  fmt,
  release,
  detectedArch,
}: {
  fmt: FormatSpec;
  release: GitHubRelease;
  detectedArch: Arch;
}) {
  const [hovered, setHovered] = useState(false);
  const primary = findAsset(release, fmt.match, detectedArch);
  const amd = findAsset(release, fmt.match, "amd64");
  const arm = findAsset(release, fmt.match, "arm64");
  const fallback = release.html_url || RELEASES_URL;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3.5 transition-colors",
        fmt.primary
          ? "border-border-hairline bg-surface-elevated hover:border-[#4f4f4f] hover:bg-[#2b2b2b]"
          : "border-border-subtle bg-transparent hover:border-[#4a4a4a] hover:bg-[#1e1e1e]",
      )}
    >
      <a href={primary?.browser_download_url ?? fallback} className="flex min-w-0 flex-1 flex-col">
        <span className={cn("text-sm", fmt.primary ? "font-semibold text-white" : "font-medium text-[#d4d4d4]")}>
          {fmt.label}
        </span>
        <span className="text-[11.5px] text-muted-ink">{fmt.sub}</span>
      </a>

      <AnimatePresence mode="wait" initial={false}>
        {hovered ? (
          <motion.div
            key="chips"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="flex shrink-0 items-center gap-1.5"
          >
            <a
              href={amd?.browser_download_url ?? fallback}
              className={cn(
                "inline-flex h-6 items-center gap-0.5 rounded-md border px-2 font-mono text-[11px] font-semibold transition-colors",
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
                "inline-flex h-6 items-center gap-0.5 rounded-md border px-2 font-mono text-[11px] font-semibold transition-colors",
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
            key="ext"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.14 }}
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-ink"
          >
            {fmt.ext} <ArrowDown className="h-3 w-3" />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function DownloadPage() {
  const [releases, setReleases] = useState<GitHubRelease[]>(FALLBACK_RELEASES);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detected, setDetected] = useState<{ os: "windows" | "linux" | "macos"; arch: Arch }>({
    os: "windows",
    arch: "amd64",
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    detectPlatform().then(setDetected);
    fetchGitHubReleases().then(({ releases: data }) => {
      if (data.length > 0) setReleases(data);
    });
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const current = releases[selectedIdx] ?? releases[0];
  const selectedLabel =
    selectedIdx === 0 && !current.prerelease ? `Latest stable` : current.tag_name;

  return (
    <div className="px-6 pb-24">
      <header className="mx-auto max-w-[820px] pb-9 pt-16 text-center">
        <div className="mb-3.5 inline-flex items-center gap-2 text-sm font-semibold text-accent-yellow">
          <Sparkles className="h-4 w-4" />
          Version {current.tag_name}
        </div>
        <h1 className="gradient-text text-[clamp(2.35rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em]">
          Download Hive Launcher
        </h1>
        <p className="mx-auto mt-3.5 max-w-[560px] text-base text-muted-ink">
          Choose an installer for Windows or Linux, from the latest stable release or an earlier
          version.
        </p>
      </header>

      {/* Recordly-style centered custom Release dropdown */}
      <div className="mb-9 flex items-center justify-center gap-3">
        <span className="text-sm font-medium text-muted-ink">Release</span>
        <div ref={dropdownRef} className="relative inline-block">
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="inline-flex min-w-[200px] items-center justify-between gap-4 rounded-[10px] border border-border-hairline bg-surface px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#4a4a4a] hover:bg-surface-elevated"
          >
            <span>{selectedLabel}</span>
            <motion.span animate={{ rotate: menuOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="h-3.5 w-3.5 text-muted-ink" />
            </motion.span>
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-full z-40 mt-1.5 rounded-xl border border-border-hairline bg-[#141414] p-1.5 shadow-[0_20px_44px_rgba(0,0,0,0.75)]"
              >
                {releases.map((r, idx) => {
                  const label = idx === 0 && !r.prerelease ? `Latest stable (${r.tag_name})` : r.tag_name;
                  return (
                    <button
                      key={r.id || r.tag_name}
                      type="button"
                      onClick={() => {
                        setSelectedIdx(idx);
                        setMenuOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[13.5px] font-medium transition-colors",
                        idx === selectedIdx
                          ? "bg-surface-elevated text-white"
                          : "text-muted-ink hover:bg-surface-elevated hover:text-white",
                      )}
                    >
                      <span>{label}</span>
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Side-by-side Windows & Linux OS Cards (Recordly layout, eagle.cool dark surface, NO portables) */}
      <div className="mx-auto grid max-w-[780px] gap-5 md:grid-cols-2">
        <div
          className={cn(
            "flex flex-col gap-4 rounded-[20px] border bg-surface p-6",
            detected.os === "windows" ? "border-accent-yellow/40" : "border-border-hairline",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2.5 text-xl font-bold tracking-[-0.015em] text-white">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 3.449 9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
              </svg>
              Windows
            </h2>
            {detected.os === "windows" && (
              <span className="rounded-full border border-accent-yellow/40 bg-accent-yellow/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-accent-yellow">
                Detected
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2.5">
            {WINDOWS_FORMATS.map((fmt) => (
              <FormatRow key={fmt.key} fmt={fmt} release={current} detectedArch={detected.arch} />
            ))}
          </div>
          <p className="mt-auto text-xs text-muted-ink">
            Hover the row to pick{" "}
            <code className="rounded border border-border-hairline bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] text-[#e2e2e2]">
              x64
            </code>{" "}
            or{" "}
            <code className="rounded border border-border-hairline bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] text-[#e2e2e2]">
              ARM64
            </code>
            .
          </p>
        </div>

        <div
          className={cn(
            "flex flex-col gap-4 rounded-[20px] border bg-surface p-6",
            detected.os === "linux" ? "border-accent-yellow/40" : "border-border-hairline",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2.5 text-xl font-bold tracking-[-0.015em] text-white">
              <Terminal className="h-5 w-5" />
              Linux
            </h2>
            {detected.os === "linux" && (
              <span className="rounded-full border border-accent-yellow/40 bg-accent-yellow/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase text-accent-yellow">
                Detected
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2.5">
            {LINUX_FORMATS.map((fmt) => (
              <FormatRow key={fmt.key} fmt={fmt} release={current} detectedArch={detected.arch} />
            ))}
          </div>
          <p className="mt-auto text-xs text-muted-ink">
            Hover any row to pick{" "}
            <code className="rounded border border-border-hairline bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] text-[#e2e2e2]">
              x64
            </code>{" "}
            or{" "}
            <code className="rounded border border-border-hairline bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] text-[#e2e2e2]">
              ARM64
            </code>
            .
          </p>
        </div>
      </div>

      <p className="mx-auto mt-7 max-w-[780px] text-center text-[13px] text-muted-ink">
        Need a portable archive (<code>.zip</code> or <code>.tar.gz</code>)?{" "}
        <a href={RELEASES_URL} target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
          View all assets on GitHub &rarr;
        </a>
      </p>

      <div className="mx-auto mt-11 grid max-w-[780px] gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border-hairline bg-surface p-6">
          <h3 className="text-[15px] font-bold text-white">AppImage &amp; Flatpak</h3>
          <pre className="mt-3 overflow-x-auto rounded-[10px] border border-border-hairline bg-[#0a0a0a] p-3.5 font-mono text-xs leading-relaxed text-[#d4d4d4]">
{`# AppImage
chmod +x Hive*.AppImage && ./Hive*.AppImage

# Flatpak
flatpak install --user Hive*.flatpak`}
          </pre>
        </div>
        <div className="rounded-2xl border border-border-hairline bg-surface p-6">
          <h3 className="text-[15px] font-bold text-white">DEB &amp; RPM</h3>
          <pre className="mt-3 overflow-x-auto rounded-[10px] border border-border-hairline bg-[#0a0a0a] p-3.5 font-mono text-xs leading-relaxed text-[#d4d4d4]">
{`# Ubuntu / Debian
sudo apt install ./hive*.deb

# Fedora / openSUSE
sudo dnf install ./hive*.rpm`}
          </pre>
        </div>
      </div>
    </div>
  );
}
