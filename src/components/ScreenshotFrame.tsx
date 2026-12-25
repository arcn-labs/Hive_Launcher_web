"use client";

import { Image as ImageIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface ScreenshotFrameProps {
  filename: string;
  label: string;
  hint?: string;
  chrome?: boolean;
  compact?: boolean;
  className?: string;
}

export function ScreenshotFrame({
  filename,
  label,
  hint,
  chrome = false,
  compact = false,
  className,
}: ScreenshotFrameProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const probe = new window.Image();
    probe.onload = () => setLoaded(true);
    probe.onerror = () => setLoaded(false);
    probe.src = `/screenshots/${filename}`;
  }, [filename]);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border border-border-hairline bg-surface-subtle",
        compact ? "aspect-video rounded-xl" : "aspect-[16/10] rounded-[18px]",
        className,
      )}
    >
      {loaded ? (
        <img
          src={`/screenshots/${filename}`}
          alt={label}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="placeholder-grid flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
          {chrome && (
            <div className="absolute inset-x-0 top-0 flex h-9 items-center justify-between border-b border-border-subtle bg-[#141414] px-3.5">
              <div className="flex gap-1.5">
                <span className="h-[9px] w-[9px] rounded-full bg-[#2f2f2f]" />
                <span className="h-[9px] w-[9px] rounded-full bg-[#2f2f2f]" />
                <span className="h-[9px] w-[9px] rounded-full bg-[#2f2f2f]" />
              </div>
              <span className="text-xs text-muted-ink">Hive Launcher</span>
              <span className="w-9" />
            </div>
          )}
          <span className="inline-flex items-center gap-2 rounded-full border border-border-hairline bg-surface px-3 py-1.5 text-xs font-semibold text-white">
            <ImageIcon className="h-3.5 w-3.5 text-accent-yellow" />
            {label}
          </span>
          {hint && (
            <p className="max-w-sm text-[13px] text-muted-ink">
              {hint}{" "}
              <code className="rounded-md border border-border-hairline bg-surface-elevated px-1.5 py-0.5 font-mono text-[12px] text-[#e2e2e2]">
                public/screenshots/{filename}
              </code>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
