"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Award, FolderGit2, Github, Home, Linkedin, Mail, Menu, User, Wrench, X } from "lucide-react";
import LanguageSelector from "./LanguageSelector";

import Hero from "@/app/sections/Hero";
import About from "@/app/sections/About";
import Skills from "@/app/sections/Skills";
import Projects from "@/app/sections/Projects";
import Certifications from "@/app/sections/Certifications";
import Contact from "@/app/sections/Contact";
import { LINKS } from "@/app/lib/content";
import type { GithubRepo } from "@/app/lib/github";
import type { DriveCategory } from "@/app/lib/drive";

// Los id coinciden con las claves del namespace "nav" en los mensajes
const TABS = [
  { id: "inicio", icon: Home },
  { id: "perfil", icon: User },
  { id: "habilidades", icon: Wrench },
  { id: "proyectos", icon: FolderGit2 },
  { id: "certificaciones", icon: Award },
  { id: "contacto", icon: Mail },
] as const;

type TabId = (typeof TABS)[number]["id"];

interface PortfolioProps {
  repos: GithubRepo[];
  categories: DriveCategory[];
  totalCerts: number;
  folderUrl: string;
}

/** Navegación por pestañas sincronizada con la dirección (#seccion). */
export default function Portfolio({ repos, categories, totalCerts, folderUrl }: PortfolioProps) {
  const t = useTranslations("nav");
  const [activeTab, setActiveTab] = useState<TabId>("inicio");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // La pestaña activa sale de la dirección: sirve para enlaces, recarga y "atrás"
  useEffect(() => {
    const syncWithHash = () => {
      const hash = window.location.hash.slice(1);
      const tab = TABS.find((t) => t.id === (hash || "inicio"));
      if (!tab) return;
      setActiveTab(tab.id);
      setMenuOpen(false);
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" }));
    };

    syncWithHash();
    window.addEventListener("hashchange", syncWithHash);
    return () => window.removeEventListener("hashchange", syncWithHash);
  }, []);

  // Cerrar el menú móvil con Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const content: Record<TabId, React.ReactNode> = {
    inicio: <Hero />,
    perfil: <About />,
    habilidades: <Skills />,
    proyectos: <Projects repos={repos} />,
    certificaciones: <Certifications categories={categories} total={totalCerts} folderUrl={folderUrl} />,
    contacto: <Contact />,
  };

  const links = (mobile: boolean) =>
    TABS.map(({ id, icon: Icon }) => {
      const active = activeTab === id;
      return (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => setMenuOpen(false)}
          aria-current={active ? "page" : undefined}
          className={`flex items-center gap-2 rounded-md px-3 text-sm font-medium transition-colors ${
            mobile ? "py-2.5" : "py-2"
          } ${active ? "bg-brand/15 text-accent" : "text-muted hover:bg-raised hover:text-ink"}`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {t(id)}
        </a>
      );
    });

  const footerLink = "flex items-center gap-1.5 rounded-md transition-colors hover:text-accent";

  return (
  <div className="flex min-h-screen flex-col bg-paper text-ink">
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3 rounded-md p-1" aria-label={t("irInicio")}>
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-accent font-display text-sm font-bold text-white shadow-lg shadow-brand/25">
            WC
          </span>
          <span className="hidden font-display text-sm font-bold text-ink sm:block lg:hidden xl:block">
            Wilbert Cárdenas
          </span>
        </a>

        <nav aria-label={t("navPrincipal")} className="hidden items-center gap-1 lg:flex">
          {links(false)}
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="menu-movil"
          aria-label={menuOpen ? t("cerrarMenu") : t("abrirMenu")}
          className="rounded-md p-2 text-muted hover:text-ink lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>

        <LanguageSelector />
      </div>
    </header>

    {/* Menú móvil - Portal pattern: overlay + panel fuera del flujo normal */}
    {menuOpen && (
      <>
        {/* Overlay que cubre toda la pantalla y cierra al click */}
        <div 
          id="menu-movil-overlay"
          className="fixed inset-0 z-50 bg-black/50 lg:hidden"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
        {/* Panel del menú - posicionado debajo del header (h-16 = 64px) */}
        <nav 
          id="menu-movil"
          className="fixed right-0 top-16 z-50 mx-4 w-64 max-w-[80%] rounded-xl border border-line bg-surface p-4 shadow-xl lg:hidden"
          role="navigation"
          aria-label={t("navPrincipal")}
        >
          <div className="space-y-2">
            {TABS.map(({ id, icon: Icon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-ink hover:bg-raised"
              >
                <Icon className="h-5 w-5" />
                {t(id)}
              </a>
            ))}
          </div>
        </nav>
      </>
    )}

    <main id="contenido" className="tab-enter flex-1">
      {content[activeTab]}
    </main>

    <footer className="border-t border-line bg-surface/40">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Wilbert Junior Cárdenas Alejo — Cusco, Perú</p>
        <div className="flex items-center gap-4">
          <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={footerLink}>
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
          <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={footerLink}>
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  </div>
);
}
