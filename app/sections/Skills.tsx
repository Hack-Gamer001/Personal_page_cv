"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { OS_LIST } from "@/app/lib/content";

/** Habilidades por categoría con logos, y sistemas operativos. */

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

// Logo: ruta de Devicon, "si:slug" de Simple Icons o "" (iniciales)
type Tool = [name: string, logo: string];

const GROUPS: { catKey: string; icon: string; tools: Tool[] }[] = [
  {
    catKey: "cats.lenguajes",
    icon: "M8 6l-6 6 6 6M16 6l6 6-6 6",
    tools: [
      ["JavaScript", "javascript/javascript-original"], ["TypeScript", "typescript/typescript-original"],
      ["Python", "python/python-original"], ["Java", "java/java-original"],
      ["C", "c/c-original"], ["C++", "cplusplus/cplusplus-original"],
      ["C#", "csharp/csharp-original"], ["PHP", "php/php-original"],
      ["Go", "go/go-original"], ["Rust", "rust/rust-original"],
      ["Kotlin", "kotlin/kotlin-original"], ["Ruby", "ruby/ruby-original"],
      ["Lua", "lua/lua-original"], ["Bash", "bash/bash-original"],
    ],
  },
  {
    catKey: "cats.frontend",
    icon: "M3 4h18v16H3zM3 9h18",
    tools: [
      ["HTML5", "html5/html5-original"], ["CSS3", "css3/css3-original"],
      ["React", "react/react-original"], ["Next.js", "nextjs/nextjs-original"],
      ["Angular", "angular/angular-original"], ["Vue.js", "vuejs/vuejs-original"],
      ["Tailwind CSS", "tailwindcss/tailwindcss-original"], ["Bootstrap", "bootstrap/bootstrap-original"],
    ],
  },
  {
    catKey: "cats.backend",
    icon: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
    tools: [
      ["Node.js", "nodejs/nodejs-original"], ["Express", "express/express-original"],
      ["Django", "django/django-plain"], ["Laravel", "laravel/laravel-original"],
      ["Spring", "spring/spring-original"], ["MySQL", "mysql/mysql-original"],
      ["PostgreSQL", "postgresql/postgresql-original"], ["MongoDB", "mongodb/mongodb-original"],
      ["SQLite", "sqlite/sqlite-original"], ["Redis", "redis/redis-original"],
    ],
  },
  {
    catKey: "cats.mobile",
    icon: "M7 2h10v20H7zM11 18h2",
    tools: [
      ["Flutter", "flutter/flutter-original"], ["Dart", "dart/dart-original"],
      ["Android Studio", "androidstudio/androidstudio-original"], ["Swift", "swift/swift-original"],
    ],
  },
  {
    catKey: "cats.tools",
    icon: "M14 6a4 4 0 0 0 5 5l-9 9-4-4 9-9z",
    tools: [
      ["Git", "git/git-original"], ["GitHub", "github/github-original"],
      ["VS Code", "vscode/vscode-original"], ["Neovim", "neovim/neovim-original"],
      ["Docker", "docker/docker-original"], ["Kubernetes", "kubernetes/kubernetes-original"],
      ["Nginx", "nginx/nginx-original"], ["Postman", "postman/postman-original"],
    ],
  },
  {
    catKey: "cats.design",
    icon: "M12 19l7-7 3 3-7 7zM18 13l-2-8L2 2l3 14 8 2zM2 2l8 8",
    tools: [
      ["Photoshop", "photoshop/photoshop-original"], ["Illustrator", "illustrator/illustrator-plain"],
      ["Premiere Pro", "premierepro/premierepro-original"], ["After Effects", "aftereffects/aftereffects-original"],
      ["Figma", "figma/figma-original"], ["Canva", "canva/canva-original"],
      ["GIMP", "gimp/gimp-original"], ["Inkscape", "inkscape/inkscape-original"],
      ["Blender", "blender/blender-original"],
    ],
  },
  {
    catKey: "cats.cyber",
    icon: "M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z",
    tools: [
      ["Nmap", ""], ["Wireshark", "si:wireshark"],
      ["Burp Suite", "si:burpsuite"], ["Metasploit", "si:metasploit"],
      ["OWASP ZAP", "si:owasp"], ["John the Ripper", ""],
      ["Hashcat", ""], ["Hydra", ""],
      ["sqlmap", ""], ["Aircrack-ng", "si:aircrackng"],
      ["Hack The Box", "si:hackthebox"], ["TryHackMe", "si:tryhackme"],
    ],
  },
];

type System = { name: string; useKey?: string; use?: string; url: string; logo: string };

const MAIN_SYSTEMS: (System & { key: string[] })[] = [
  { key: ["arch", "omarchy", "endeavour"], name: "Arch Linux + Omarchy", useKey: "use.mainDesktop", url: "https://omarchy.org", logo: "si:archlinux" },
  { key: ["debian"], name: "Debian", useKey: "use.servers", url: "https://www.debian.org", logo: "debian/debian-original" },
  { key: ["ubuntu"], name: "Ubuntu", useKey: "use.development", url: "https://ubuntu.com", logo: "ubuntu/ubuntu-original" },
  { key: ["parrot"], name: "Parrot OS", useKey: "use.pentesting", url: "https://parrotsec.org", logo: "si:parrotsecurity" },
  { key: ["kali"], name: "Kali Linux", useKey: "use.pentesting", url: "https://www.kali.org", logo: "si:kalilinux" },
  { key: ["fedora"], name: "Fedora", useKey: "use.development", url: "https://fedoraproject.org", logo: "si:fedora" },
  { key: ["mint"], name: "Linux Mint", useKey: "use.desktop", url: "https://linuxmint.com", logo: "si:linuxmint" },
  { key: ["windows"], name: "Windows", useKey: "use.office", url: "https://www.microsoft.com/windows", logo: "windows11/windows11-original" },
  { key: ["macos"], name: "macOS", useKey: "use.desktop", url: "https://www.apple.com/macos", logo: "si:apple" },
  { key: ["android"], name: "Android", useKey: "use.mobile", url: "https://www.android.com", logo: "si:android" },
  { key: ["ios"], name: "iOS", useKey: "use.mobile", url: "https://www.apple.com/ios", logo: "si:apple" },
];

// Conserva los sistemas de OS_LIST que no estén ya arriba
const EXTRA_SYSTEMS: System[] = OS_LIST.filter((os) => {
  const name = os.name.toLowerCase().replace(/\s/g, "");
  return !MAIN_SYSTEMS.some((s) => s.key.some((k) => name.includes(k)));
}).map((os) => ({
  name: os.name,
  use: os.use,
  url: os.url,
  logo: `si:${os.name.toLowerCase().replace(/[^a-z0-9]/g, "")}`,
}));

const SYSTEMS: System[] = [...MAIN_SYSTEMS, ...EXTRA_SYSTEMS];

function Logo({ name, logo, size = 20 }: { name: string; logo: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const src = logo.startsWith("si:")
    ? `https://cdn.simpleicons.org/${logo.slice(3)}`
    : `${DEVICON}/${logo}.svg`;

  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center rounded bg-white p-1 transition-transform duration-300 group-hover:scale-110"
    >
      {!logo || failed ? (
        <span style={{ width: size, height: size }} className="flex items-center justify-center text-[10px] font-bold text-black">
          {name.slice(0, 2).toUpperCase()}
        </span>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" width={size} height={size} loading="lazy" onError={() => setFailed(true)} />
      )}
    </span>
  );
}

// Textos con fallback al español original (diseño idéntico)
const TEXTS: Record<string, string> = {
  sectionTitle: "Habilidades",
  subtitle: "Desarrollo, diseño gráfico y ciberseguridad. Los sistemas operativos enlazan a su sitio oficial.",
  operatingSystems: "Sistemas operativos",
};

export default function Skills() {
  const t = useTranslations("skills");
  const tr = (key: string) => {
    try {
      return t(key);
    } catch {
      return TEXTS[key] ?? key;
    }
  };
  
  return (
    <section id="habilidades" aria-labelledby="habilidades-titulo" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <header className="mb-10 border-t-2 border-brand pt-6">
          <p aria-hidden="true" className="font-mono text-xs text-muted">02</p>
          <h2 id="habilidades-titulo" className="font-display text-2xl font-bold text-ink sm:text-3xl">
            {tr("sectionTitle")}
          </h2>
          <p className="mt-2 max-w-prose text-sm text-muted">
            {tr("subtitle")}
          </p>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          {GROUPS.map((group) => (
            <div key={group.catKey} className="rounded-lg border border-line bg-surface p-5">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-ink">
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-brand"
                >
                  <path d={group.icon} />
                </svg>
                {tr(group.catKey)}
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {group.tools.map(([name, logo]) => (
                  <li
                    key={name}
                    className="group flex items-center gap-2 rounded-md border border-line px-2 py-2 text-xs font-medium text-ink transition-colors hover:border-brand hover:bg-raised"
                  >
                    <Logo name={name} logo={logo} />
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <h3 className="font-display text-sm font-bold text-ink">{tr("operatingSystems")}</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SYSTEMS.map((os) => (
              <li key={os.name}>
                <a
                  href={os.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col items-center gap-2 rounded-lg border border-line bg-surface p-4 text-center transition-colors hover:border-brand hover:bg-raised"
                >
                  <Logo name={os.name} logo={os.logo} size={32} />
                  <span className="text-sm font-semibold text-ink">{os.name}</span>
                  <span className="text-xs text-muted">{os.useKey ? tr(os.useKey) : os.use}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
