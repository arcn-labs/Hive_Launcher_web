import { Sparkles } from "lucide-react";
import { LICENSE_URL } from "@/lib/releases";

export default function DocsPage() {
  return (
    <div className="px-6 pb-24">
      <header className="mx-auto max-w-[820px] border-b border-border-subtle pb-10 pt-16 text-center">
        <div className="mb-3.5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">
          <Sparkles className="h-4 w-4" />
          Documentation
        </div>
        <h1 className="gradient-text text-[clamp(2.35rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.025em]">
          Docs &amp; Legal
        </h1>
        <p className="mx-auto mt-3.5 max-w-[560px] text-base text-muted-ink">
          License summary, privacy notes, and trademark information.
        </p>
      </header>

      <div className="mx-auto mt-12 grid max-w-[820px] gap-4">
        <section className="rounded-2xl border border-border-hairline bg-surface p-7">
          <h2 className="text-xl font-bold text-white">License</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-ink">
            Hive Launcher is released under the{" "}
            <strong className="text-white">Hive Source-Available Personal Use License</strong>. You
            may inspect, build, and modify the source code for personal use, but redistributing
            modified or unmodified builds without explicit permission is not permitted.
          </p>
          <a
            href={LICENSE_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-accent-yellow hover:underline"
          >
            Read full LICENSE on GitHub &rarr;
          </a>
        </section>

        <section className="rounded-2xl border border-border-hairline bg-surface p-7">
          <h2 className="text-xl font-bold text-white">Privacy</h2>
          <ul className="mt-3 ml-5 list-disc space-y-2 text-[15px] leading-relaxed text-muted-ink">
            <li>Zero telemetry, analytics, or tracking data collected inside Hive Launcher.</li>
            <li>Account tokens, preferences, and instances are stored locally on your machine.</li>
            <li>
              Network requests go only to Mojang/Microsoft, Modrinth, CurseForge, Adoptium Java,
              and GitHub Releases.
            </li>
            <li>
              This website queries the public GitHub Releases API to display installers and release
              notes.
            </li>
          </ul>
        </section>

        <section className="rounded-2xl border border-border-hairline bg-surface p-7">
          <h2 className="text-xl font-bold text-white">Terms &amp; Trademarks</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-ink">
            Hive Launcher is an independent project by <strong className="text-white">arcn-labs</strong>{" "}
            and is not affiliated with, endorsed by, or sponsored by Mojang AB, Microsoft
            Corporation, Modrinth, or CurseForge. Software is provided as-is without warranty.
          </p>
        </section>
      </div>
    </div>
  );
}
