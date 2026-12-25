import Link from "next/link";
import { REPO_URL } from "@/lib/releases";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle py-9 text-[13px] text-muted-ink">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-6">
        <div className="flex items-center gap-2.5">
          <img src="/assets/hive-logo-256.png" alt="Hive Launcher" className="h-[22px] w-[22px] rounded-md" />
          <span>Copyright 2026 arcn-labs &middot; Not affiliated with Mojang AB or Microsoft.</span>
        </div>
        <div className="flex flex-wrap gap-5">
          <Link href="/download" className="transition-colors hover:text-white">
            Download
          </Link>
          <Link href="/changelog" className="transition-colors hover:text-white">
            Changelog
          </Link>
          <Link href="/docs" className="transition-colors hover:text-white">
            Privacy
          </Link>
          <Link href="/docs" className="transition-colors hover:text-white">
            License
          </Link>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
