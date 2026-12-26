"use client";

import { ArrowRight, Check, Download, Monitor, Terminal } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { SplitButton, SplitButtonAction } from "@/components/ui/split-button";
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

interface HeroDownloadButtonProps {
  release: GitHubRelease | null;
}

export function HeroDownloadButton({ release }: HeroDownloadButtonProps) {
  const router = useRouter();
  const [detected, setDetected] = useState<{ os: "windows" | "linux" | "macos"; arch: Arch }>({
    os: "windows",
    arch: "amd64",
  });
  const [started, setStarted] = useState(false);

  useEffect(() => {
    detectPlatform().then(setDetected);
  }, []);

  const rec = pickPrimaryInstaller(release, detected);
  const fallback = release?.html_url ?? RELEASES_URL;

  const triggerUrl = (url: string) => {
    if (url.startsWith("/")) {
      router.push(url);
      return;
    }
    window.location.href = url;
    setStarted(true);
    window.setTimeout(() => setStarted(false), 2400);
  };

  const winAmd = findAsset(release, WINDOWS_FORMATS[0].match, "amd64");
  const winArm = findAsset(release, WINDOWS_FORMATS[0].match, "arm64");
  const linAppImg = findAsset(release, LINUX_FORMATS[0].match, detected.arch);
  const linFlatpak = findAsset(release, LINUX_FORMATS[1].match, detected.arch);
  const linDeb = findAsset(release, LINUX_FORMATS[2].match, detected.arch);
  const linRpm = findAsset(release, LINUX_FORMATS[3].match, detected.arch);

  const actions: SplitButtonAction[] = [
    {
      label: `Linux AppImage (${detected.arch === "arm64" ? "ARM64" : "x64"})`,
      icon: <Terminal size={14} />,
      onSelect: () => triggerUrl(linAppImg?.browser_download_url ?? fallback),
    },
    {
      label: `Linux Flatpak (${detected.arch === "arm64" ? "ARM64" : "x64"})`,
      icon: <Terminal size={14} />,
      onSelect: () => triggerUrl(linFlatpak?.browser_download_url ?? fallback),
    },
    {
      label: `Linux .deb (${detected.arch === "arm64" ? "ARM64" : "x64"})`,
      icon: <Terminal size={14} />,
      onSelect: () => triggerUrl(linDeb?.browser_download_url ?? fallback),
    },
    {
      label: `Linux .rpm (${detected.arch === "arm64" ? "ARM64" : "x64"})`,
      icon: <Terminal size={14} />,
      onSelect: () => triggerUrl(linRpm?.browser_download_url ?? fallback),
    },
    {
      label: "Windows x64 (.exe)",
      icon: <Monitor size={14} />,
      onSelect: () => triggerUrl(winAmd?.browser_download_url ?? fallback),
    },
    {
      label: "Windows ARM64 (.exe)",
      icon: <Monitor size={14} />,
      onSelect: () => triggerUrl(winArm?.browser_download_url ?? fallback),
    },
    {
      label: "All Downloads",
      icon: <ArrowRight size={14} />,
      onSelect: () => router.push("/download"),
    },
  ];

  return (
    <SplitButton
      label={started ? "Starting download" : rec.label}
      icon={started ? <Check size={15} /> : <Download size={15} />}
      onClick={() => triggerUrl(rec.url)}
      actions={actions}
      variant="primary"
      openOnHover
    />
  );
}
