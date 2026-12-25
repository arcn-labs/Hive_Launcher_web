"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { REPO_URL } from "@/lib/releases";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#showcase", label: "Interface" },
  { href: "/download", label: "Download" },
  { href: "/changelog", label: "Changelog" },
  { href: "/docs", label: "Docs" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-border-subtle bg-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-5 px-6">
        <Link href="/" className="inline-flex items-center gap-2.5 text-[15px] font-bold tracking-tight text-white">
          <img src="/assets/hive-logo-256.png" alt="Hive Launcher" className="h-7 w-7 rounded-lg" />
          <span>Hive Launcher</span>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {LINKS.map((item) => {
            const active =
              item.href === pathname ||
              (item.href === "/download" && pathname.startsWith("/download"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  active ? "text-white" : "text-muted-ink hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-border-hairline bg-surface-elevated px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#4a4a4a] hover:bg-[#2d2d2d]"
          >
            GitHub
          </a>
          <Link
            href="/download"
            className="inline-flex items-center justify-center rounded-lg border border-white bg-white px-4 py-2 text-[13px] font-semibold text-black transition-colors hover:bg-[#e8e8e8]"
          >
            Download
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-hairline bg-surface text-white md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-border-subtle bg-[#080808] md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="py-2 text-[15px] font-medium text-muted-ink transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="py-2 text-[15px] font-medium text-muted-ink transition-colors hover:text-white"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
