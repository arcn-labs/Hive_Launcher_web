"use client";

import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  FALLBACK_RELEASES,
  fetchGitHubReleases,
  formatDate,
  GitHubRelease,
  RELEASES_URL,
} from "@/lib/releases";

export default function ChangelogPage() {
  const [releases, setReleases] = useState<GitHubRelease[]>(FALLBACK_RELEASES);

  useEffect(() => {
    fetchGitHubReleases().then(({ releases: data }) => {
      if (data.length > 0) setReleases(data);
    });
  }, []);

  return (
    <div className="px-6 pb-24">
      <header className="mx-auto max-w-[820px] border-b border-border-subtle pb-10 pt-16 text-center">
        <div className="mb-3.5 inline-flex items-center gap-2 text-sm font-semibold text-accent-pink">
          <Sparkles className="h-4 w-4" />
          Releases
        </div>
        <h1 className="gradient-text text-[clamp(2.35rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em]">
          Changelog
        </h1>
        <p className="mx-auto mt-3.5 max-w-[560px] text-base text-muted-ink">
          Every update synced directly from GitHub Releases.
        </p>
      </header>

      <div className="mx-auto mt-12 grid max-w-[820px] gap-4">
        {releases.map((r) => (
          <article key={r.id || r.tag_name} className="rounded-2xl border border-border-hairline bg-surface p-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3.5">
              <h2 className="text-xl font-bold text-white">{r.name || r.tag_name}</h2>
              <span className="rounded-full border border-border-hairline bg-surface-elevated px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-muted-ink">
                {r.tag_name}
                {r.published_at ? ` · ${formatDate(r.published_at)}` : ""}
              </span>
            </div>

            <div className="space-y-2 text-[14.5px] leading-relaxed text-muted-ink [&_h2]:mt-4 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-white [&_h3]:mt-4 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-accent-yellow [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-white [&_ul]:space-y-1.5">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{r.body || ""}</ReactMarkdown>
            </div>

            <div className="mt-5 border-t border-border-subtle pt-3.5">
              <a
                href={r.html_url || RELEASES_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-accent-yellow hover:underline"
              >
                View release on GitHub &rarr;
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
