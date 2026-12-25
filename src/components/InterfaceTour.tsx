"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ScreenshotFrame } from "@/components/ScreenshotFrame";
import { cn } from "@/lib/utils";

const TABS = [
  {
    key: "home",
    label: "Home",
    file: "tab-home.png",
    title: "Your launcher, ready immediately",
    desc: "Pick up where you left off with a clean hero card, persistent custom wallpapers, quick instance actions, and inline launch progress.",
    bullets: [
      "Persistent custom wallpaper selection",
      "Inline first-launch download progress bar",
      "Quick Create & Import Modpack shortcuts",
    ],
  },
  {
    key: "explore",
    label: "Explore",
    file: "tab-explore.png",
    title: "Modrinth & CurseForge in one place",
    desc: "Fast dual-platform explorer for mods, modpacks, resource packs, data packs, and shaders with multi-select filters.",
    bullets: [
      "Multi-select versions and mod loaders",
      "Pre-selects instance loader from + Add Content",
      "Custom pagination up to 100 items per page",
    ],
  },
  {
    key: "instances",
    label: "Instances",
    file: "tab-instances.png",
    title: "Isolated profiles & safe updates",
    desc: "Keep every Minecraft version clean in its own folder. Batch-update mods selectively or switch individual mod versions.",
    bullets: [
      "Import from Prism Launcher, .mrpack, and CurseForge zips",
      "Batch update dialog with Select / Deselect All",
      "Per-instance Playing / hover Stop status",
    ],
  },
  {
    key: "skins",
    label: "Skins & Capes",
    file: "tab-skins.png",
    title: "Manage your look with live sync",
    desc: "Browse grouped skin collections, switch saved skins, sync changes to Mojang servers, and preview before applying.",
    bullets: [
      "Auto-refreshes Microsoft authentication tokens",
      "Grouped skin sections with custom skin & cape upload",
      "3D preview (cape & elytra positioning currently WIP)",
    ],
  },
  {
    key: "settings",
    label: "Settings",
    file: "tab-settings.png",
    title: "Full control without clutter",
    desc: "Managed Adoptium Java installer, automatic RAM detection, theme customization, and built-in Discord Rich Presence toggle.",
    bullets: [
      "Auto-installs exact Java version (8, 17, 21, 25)",
      "Streaming Java download progress indicator",
      "Discord Rich Presence enabled by default, toggleable anytime",
    ],
  },
];

export function InterfaceTour() {
  const [activeKey, setActiveKey] = useState("home");
  const active = TABS.find((t) => t.key === activeKey) ?? TABS[0];

  return (
    <div>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="tablist">
        {TABS.map((tab) => {
          const isActive = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(tab.key)}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                isActive ? "text-white" : "text-muted-ink hover:text-white",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="showcase-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full border border-border-hairline bg-surface-elevated"
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="grid items-center gap-8 rounded-[20px] border border-border-hairline bg-surface p-7 lg:grid-cols-[1.45fr_1fr]">
        <div className="order-first lg:order-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <ScreenshotFrame
                filename={active.file}
                label={`${active.label} Screenshot`}
                hint="Save screenshot at"
                compact
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-2xl font-bold tracking-[-0.02em] text-white">{active.title}</h3>
            <p className="mt-2.5 text-[15px] leading-relaxed text-muted-ink">{active.desc}</p>
            <ul className="mt-5 grid gap-2.5">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex items-center gap-2.5 text-sm text-[#e5e5e5]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-yellow" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
