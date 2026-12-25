export const REPO_OWNER = "arcn-labs";
export const REPO_NAME = "Hive_Launcher";
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const RELEASES_URL = `${REPO_URL}/releases`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const LICENSE_URL = `${REPO_URL}/blob/main/LICENSE`;

export type DetectedOS = "windows" | "linux" | "macos";
export type Arch = "amd64" | "arm64";

export interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  body: string;
  published_at: string;
  html_url: string;
  prerelease: boolean;
  assets: GitHubAsset[];
}

export interface FormatSpec {
  key: string;
  label: string;
  sub: string;
  ext: string;
  primary: boolean;
  match: (name: string) => boolean;
}

// Non-portable installers only (.zip and .tar.gz intentionally excluded)
export const WINDOWS_FORMATS: FormatSpec[] = [
  {
    key: "exe",
    label: "Installer",
    sub: "Recommended setup wizard",
    ext: ".exe",
    primary: true,
    match: (name) => {
      const l = name.toLowerCase();
      return l.includes("windows") && l.endsWith(".exe");
    },
  },
];

export const LINUX_FORMATS: FormatSpec[] = [
  {
    key: "appimage",
    label: "AppImage",
    sub: "Works on any Linux distro",
    ext: ".AppImage",
    primary: true,
    match: (name) => name.toLowerCase().endsWith(".appimage"),
  },
  {
    key: "flatpak",
    label: "Flatpak",
    sub: "Sandboxed bundle",
    ext: ".flatpak",
    primary: true,
    match: (name) => name.toLowerCase().endsWith(".flatpak"),
  },
  {
    key: "deb",
    label: "Debian / Ubuntu",
    sub: "Mint, Pop!_OS & derivatives",
    ext: ".deb",
    primary: false,
    match: (name) => name.toLowerCase().endsWith(".deb"),
  },
  {
    key: "rpm",
    label: "Fedora / RHEL",
    sub: "openSUSE & derivatives",
    ext: ".rpm",
    primary: false,
    match: (name) => name.toLowerCase().endsWith(".rpm"),
  },
];

export const FALLBACK_RELEASES: GitHubRelease[] = [
  {
    id: 0,
    tag_name: "v1.0.0",
    name: "Hive Launcher v1.0.0",
    published_at: "2026-12-25T00:00:00Z",
    html_url: RELEASES_URL,
    prerelease: false,
    assets: [],
    body: [
      "- Native Rust + Qt 6 (CXX-Qt) desktop launcher built for speed and low memory usage.",
      "- Full Modrinth and CurseForge explorer for mods, modpacks, resource packs, data packs, and shaders.",
      "- Managed Adoptium Java installer with automatic version matching (including Java 25).",
      "- Parallel retrying asset downloader with inline progress tracking.",
      "- One-click instance importer supporting Prism Launcher, .mrpack, and CurseForge zips.",
      "- Mod update manager with selective batch updates and per-mod version switching.",
      "- Skins & Capes page with Mojang token auto-refresh and 3D preview (cape/elytra WIP).",
      "- Zero-dependency Discord Rich Presence (enabled by default, toggleable in Accounts).",
      "- Cross-platform builds for Windows and Linux (amd64 / arm64).",
    ].join("\n"),
  },
];

export function getAssetArch(name: string): Arch {
  const lower = name.toLowerCase();
  if (lower.includes("arm64") || lower.includes("aarch64")) return "arm64";
  return "amd64";
}

export function findAsset(
  release: GitHubRelease | null,
  matcher: (name: string) => boolean,
  arch: Arch,
): GitHubAsset | null {
  const assets = release?.assets ?? [];
  const matching = assets.filter((a) => matcher(a.name));
  if (!matching.length) return null;
  return matching.find((a) => getAssetArch(a.name) === arch) ?? matching[0];
}

export async function detectPlatform(): Promise<{ os: DetectedOS; arch: Arch }> {
  if (typeof navigator === "undefined") return { os: "windows", arch: "amd64" };
  const ua = (navigator.userAgent || "").toLowerCase();
  let os: DetectedOS = "windows";
  if (ua.includes("linux")) os = "linux";
  else if (ua.includes("mac")) os = "macos";

  let arch: Arch = ua.includes("arm64") || ua.includes("aarch64") ? "arm64" : "amd64";

  const uaData = (
    navigator as Navigator & {
      userAgentData?: {
        getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; platform?: string }>;
      };
    }
  ).userAgentData;

  if (uaData?.getHighEntropyValues) {
    try {
      const hints = await uaData.getHighEntropyValues(["architecture", "platform"]);
      const plat = (hints.platform || "").toLowerCase();
      if (plat.includes("linux")) os = "linux";
      else if (plat.includes("win")) os = "windows";
      else if (plat.includes("mac")) os = "macos";
      if ((hints.architecture || "").toLowerCase().includes("arm")) arch = "arm64";
    } catch {
      // Fallback to UA detection
    }
  }
  return { os, arch };
}

export function pickPrimaryInstaller(
  release: GitHubRelease | null,
  detected: { os: DetectedOS; arch: Arch },
): { url: string; label: string; ext: string } {
  if (!release) return { url: "/download", label: "Download Hive", ext: "" };
  if (detected.os === "linux") {
    const appImg = findAsset(release, LINUX_FORMATS[0].match, detected.arch);
    if (appImg) {
      return { url: appImg.browser_download_url, label: "Download for Linux", ext: ".AppImage" };
    }
    const flatpak = findAsset(release, LINUX_FORMATS[1].match, detected.arch);
    if (flatpak) {
      return { url: flatpak.browser_download_url, label: "Download for Linux", ext: ".flatpak" };
    }
    return { url: "/download", label: "Download for Linux", ext: ".AppImage" };
  }
  const winExe = findAsset(release, WINDOWS_FORMATS[0].match, detected.arch);
  return {
    url: winExe ? winExe.browser_download_url : "/download",
    label: "Download for Windows",
    ext: ".exe",
  };
}

export function formatDate(iso: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

export async function fetchGitHubReleases(): Promise<{
  releases: GitHubRelease[];
  fallback: boolean;
}> {
  try {
    const res = await fetch(
      `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as GitHubRelease[];
    if (Array.isArray(data) && data.length > 0) {
      return { releases: data, fallback: false };
    }
  } catch {
    // Fallback below
  }
  return { releases: FALLBACK_RELEASES, fallback: true };
}
