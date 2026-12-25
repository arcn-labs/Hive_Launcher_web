"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Cpu,
  Download,
  FolderOpen,
  Lock,
  MessageSquare,
  RefreshCw,
  Sliders,
  Sparkles,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HeroDownloadButton } from "@/components/HeroDownloadButton";
import { InterfaceTour } from "@/components/InterfaceTour";
import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import {
  FALLBACK_RELEASES,
  fetchGitHubReleases,
  GitHubRelease,
  REPO_URL,
} from "@/lib/releases";

const SMALL_FEATURES = [
  {
    icon: Zap,
    title: "Native Rust + Qt 6",
    desc: "No embedded browser overhead. Fast cold start, responsive navigation, and low memory usage.",
  },
  {
    icon: Cpu,
    title: "Auto Managed Java",
    desc: "Detects each Minecraft release's exact Java version and downloads Adoptium runtimes automatically.",
  },
  {
    icon: RefreshCw,
    title: "Batch Mod Updates",
    desc: "Preview every available mod update, deselect anything to hold back, and update with progress tracking.",
  },
  {
    icon: Sliders,
    title: "Version Switcher",
    desc: "Switch installed mods between compatible versions right inside the instance content manager.",
  },
  {
    icon: Download,
    title: "Fast Asset Engine",
    desc: "Parallel downloading with automatic retries and inline progress feedback so launches never feel stuck.",
  },
  {
    icon: FolderOpen,
    title: "Safe Instance Import",
    desc: "Scans installed launchers and copies instances without deleting the originals unless confirmed.",
  },
  {
    icon: Lock,
    title: "Auto Token Refresh",
    desc: "Checks Microsoft account sessions automatically and renews tokens silently before launch.",
  },
  {
    icon: MessageSquare,
    title: "Discord Rich Presence",
    desc: "Zero-dependency Discord RPC built in — enabled by default and toggleable in Accounts.",
  },
];

const FORMAT_BADGES = [
  { name: "Fabric", kind: "loader" },
  { name: "Forge", kind: "loader" },
  { name: "NeoForge", kind: "loader" },
  { name: "Quilt", kind: "loader" },
  { name: ".mrpack", kind: "modpack" },
  { name: ".zip", kind: "curseforge" },
  { name: "Prism", kind: "import" },
  { name: "Java 8–25", kind: "adoptium" },
  { name: "Win / Linux", kind: "x64 · arm64" },
];

const PACKAGE_CHIPS = [
  { code: ".EXE", label: "Windows" },
  { code: "APP", label: "AppImage" },
  { code: "FLT", label: "Flatpak" },
  { code: ".DEB", label: "Debian/Ubuntu" },
  { code: ".RPM", label: "Fedora/RHEL" },
];

export function HomeClient() {
  const [latest, setLatest] = useState<GitHubRelease>(FALLBACK_RELEASES[0]);

  useEffect(() => {
    fetchGitHubReleases().then(({ releases }) => {
      const stable = releases.find((r) => !r.prerelease) ?? releases[0];
      if (stable) setLatest(stable);
    });
  }, []);

  return (
    <div>
      {/* Centered Hero Stack (eagle.cool layout) */}
      <header className="px-6 pb-20 pt-16 text-center md:pb-24 md:pt-20">
        <div className="mx-auto max-w-[1120px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-7 inline-flex items-center justify-center"
          >
            <div className="pointer-events-none absolute h-[140px] w-[140px] rounded-[36px] bg-[radial-gradient(circle,rgba(245,200,66,0.42)_0%,rgba(74,158,255,0.18)_45%,transparent_72%)] blur-[22px]" />
            <div className="relative h-[84px] w-[84px] rounded-[22px] border border-white/15 bg-[#0e0e0e] p-2">
              <img
                src="/assets/hive-logo-256.png"
                alt="Hive Launcher"
                className="h-full w-full rounded-[14px] object-contain"
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="gradient-text text-[clamp(2.5rem,5.5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em]"
          >
            Play Minecraft, faster.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-4 max-w-[560px] text-[17px] leading-[1.6] text-muted-ink"
          >
            A native Minecraft launcher crafted with Rust and Qt 6. Organize instances, browse
            Modrinth and CurseForge, manage Java automatically, and launch with zero bloat.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <HeroDownloadButton release={latest} />
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-[10px] border border-border-hairline bg-surface-elevated px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#4a4a4a] hover:bg-[#2d2d2d]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.55v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                </svg>
                GitHub
              </a>
            </div>
            <div className="text-[12.5px] text-muted-ink">
              Version {latest.tag_name} &middot; Windows &amp; Linux (x64 / ARM64) &middot;{" "}
              <Link href="/changelog" className="text-white underline underline-offset-4">
                Release notes
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14"
          >
            <ScreenshotFrame
              filename="hero-home.png"
              label="Main Launcher Window"
              hint="Drop your screenshot at"
              chrome
            />
          </motion.div>
        </div>
      </header>

      {/* Features Section (eagle.cool layout) */}
      <section id="features" className="border-t border-border-subtle px-6 py-24">
        <div className="mx-auto max-w-[1120px]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-14 text-center"
          >
            <div className="mb-3.5 inline-flex items-center gap-2 text-sm font-semibold text-accent-pink">
              <Sparkles className="h-4 w-4" />
              Features
            </div>
            <h2 className="gradient-text text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em]">
              Built for Everyday Play
            </h2>
            <p className="mx-auto mt-3.5 max-w-[600px] text-base text-muted-ink">
              Every workflow is trimmed down to stay fast, predictable, and easy to manage across
              all your instances.
            </p>
          </motion.div>

          {/* 2-Column Large Bordered Feature Cards */}
          <div className="grid gap-5 lg:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col gap-5 rounded-2xl border border-border-hairline bg-surface p-7"
            >
              <h3 className="text-xl font-bold tracking-[-0.015em] text-white">
                Unified Content &amp; Runtime Sync
              </h3>
              <div className="flex min-h-[196px] items-center justify-center gap-3 rounded-xl border border-border-subtle bg-[#101010] px-5 py-7 sm:gap-3.5">
                <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-2xl border border-border-hairline bg-surface-elevated p-3 sm:h-[60px] sm:w-[60px]">
                  <img src="/assets/modrinth.svg" alt="Modrinth" className="h-full w-full object-contain" />
                </div>
                <div className="h-px w-4 shrink-0 bg-gradient-to-r from-[#333] via-[#666] to-[#333] sm:w-6" />
                <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-[20px] border border-accent-yellow/45 bg-[#16140c] p-2.5 sm:h-[72px] sm:w-[72px]">
                  <img src="/assets/hive-logo-256.png" alt="Hive" className="h-full w-full object-contain" />
                </div>
                <div className="h-px w-4 shrink-0 bg-gradient-to-r from-[#333] via-[#666] to-[#333] sm:w-6" />
                <div className="flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-2xl border border-border-hairline bg-surface-elevated p-3 sm:h-[60px] sm:w-[60px]">
                  <img src="/assets/curseforge.svg" alt="CurseForge" className="h-full w-full object-contain" />
                </div>
              </div>
              <p className="text-[14.5px] leading-relaxed text-muted-ink">
                Search, install, and update mods, modpacks, resource packs, data packs, and shaders
                from both Modrinth and CurseForge in one fast interface — alongside automatic
                Adoptium Java runtime matching.
              </p>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="flex flex-col gap-5 rounded-2xl border border-border-hairline bg-surface p-7"
            >
              <h3 className="text-xl font-bold tracking-[-0.015em] text-white">
                Compatible with Your Setup
              </h3>
              <div className="grid min-h-[196px] grid-cols-2 content-center gap-2.5 rounded-xl border border-border-subtle bg-[#101010] p-6 sm:grid-cols-3">
                {FORMAT_BADGES.map((b) => (
                  <div
                    key={b.name}
                    className="rounded-[10px] border border-border-hairline bg-surface-elevated px-2.5 py-3 text-center"
                  >
                    <div className="text-[13px] font-semibold text-white">{b.name}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-muted-ink">{b.kind}</div>
                  </div>
                ))}
              </div>
              <p className="text-[14.5px] leading-relaxed text-muted-ink">
                Import existing Prism Launcher instances, install Modrinth and CurseForge packs
                cleanly into isolated folders, and run any loader on Windows or Linux without
                juggling extra tools.
              </p>
            </motion.article>
          </div>

          {/* 8-Item Transparent Small Feature Grid (eagle.cool signature) */}
          <div className="mt-14 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {SMALL_FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  className="flex flex-col gap-2.5"
                >
                  <Icon className="h-6 w-6 text-white/90" strokeWidth={1.7} />
                  <h3 className="inline-flex items-center gap-1 text-[15px] font-semibold text-white">
                    {feat.title}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted-ink" />
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-muted-ink">{feat.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pill Tab Bar Interface Showcase */}
      <section id="showcase" className="border-t border-border-subtle px-6 py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-12 text-center">
            <div className="mb-3.5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">
              <Sparkles className="h-4 w-4" />
              Interface Tour
            </div>
            <h2 className="gradient-text text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em]">
              Designed to Stay Out of Your Way
            </h2>
            <p className="mx-auto mt-3.5 max-w-[600px] text-base text-muted-ink">
              Click through each page below. Drop your screenshots into{" "}
              <code className="rounded-md border border-border-hairline bg-surface-elevated px-1.5 py-0.5 font-mono text-[13px] text-[#e2e2e2]">
                public/screenshots/
              </code>{" "}
              to replace the placeholders automatically.
            </p>
          </div>

          <InterfaceTour />
        </div>
      </section>

      {/* Highlights Row (eagle.cool elevated borderless #242424 cards) */}
      <section className="border-t border-border-subtle px-6 py-24">
        <div className="mx-auto max-w-[1120px]">
          <div className="mb-12 text-center">
            <div className="mb-3.5 inline-flex items-center gap-2 text-sm font-semibold text-accent-yellow">
              <Sparkles className="h-4 w-4" />
              Highlights
            </div>
            <h2 className="gradient-text-warm text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em]">
              Why Switch to Hive
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Native Performance",
                sub: "Rust + CXX-Qt + Qt 6",
                body: "Built as a true native binary rather than a web wrapper, keeping startup quick and background RAM usage minimal while Minecraft runs.",
              },
              {
                num: "02",
                title: "Always Up to Date",
                sub: "Dynamic MC & Loader Metadata",
                body: "New Minecraft versions and loader builds appear automatically without waiting for a launcher update — plus full mod update checks.",
              },
              {
                num: "03",
                title: "Privacy First",
                sub: "Zero Telemetry",
                body: "Accounts, tokens, and instances live locally on your disk. Network calls go only to the official services you actively use.",
              },
            ].map((item) => (
              <div key={item.num} className="flex flex-col gap-3.5 rounded-2xl bg-surface-elevated p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-hairline bg-surface font-mono text-xs font-bold text-accent-yellow">
                    {item.num}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="text-xs text-muted-ink">{item.sub}</div>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-[#d8d8d8]">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-5">
            {PACKAGE_CHIPS.map((chip) => (
              <div key={chip.code} className="flex min-w-[78px] flex-col items-center gap-2">
                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-border-hairline bg-surface font-mono text-[11px] font-bold text-white">
                  {chip.code}
                </div>
                <span className="text-xs text-muted-ink">{chip.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border-subtle px-6 py-24 text-center">
        <div className="mx-auto max-w-[1120px]">
          <div className="relative mb-6 inline-flex items-center justify-center">
            <div className="pointer-events-none absolute h-[130px] w-[130px] rounded-[36px] bg-[radial-gradient(circle,rgba(245,200,66,0.38)_0%,rgba(74,158,255,0.16)_45%,transparent_72%)] blur-[22px]" />
            <div className="relative h-[76px] w-[76px] rounded-[20px] border border-white/15 bg-[#0e0e0e] p-2">
              <img src="/assets/hive-logo-256.png" alt="Hive Launcher" className="h-full w-full rounded-[13px] object-contain" />
            </div>
          </div>
          <h2 className="gradient-text text-[clamp(2rem,4vw,2.75rem)] font-bold leading-[1.14] tracking-[-0.02em]">
            Ready to launch with Hive?
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] text-base text-muted-ink">
            Download the latest installer for Windows or Linux (x64 &amp; ARM64).
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-2.5">
            <Link
              href="/download"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-white bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#e8e8e8]"
            >
              Download {latest.tag_name}
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-border-hairline bg-surface-elevated px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#4a4a4a] hover:bg-[#2d2d2d]"
            >
              View Source
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
