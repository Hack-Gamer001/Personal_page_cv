"use client";

import { useEffect, useRef, useState } from "react";
import { Award, FolderGit2, Github, Home, Linkedin, Mail, Menu, User, Wrench, X } from "lucide-react";

import Hero from "@/app/sections/Hero";
import About from "@/app/sections/About";
import Skills from "@/app/sections/Skills";
import Projects from "@/app/sections/Projects";
import Certifications from "@/app/sections/Certifications";
import Contact from "@/app/sections/Contact";
import { LINKS } from "@/app/lib/content";
import type { GithubRepo } from "@/app/lib/github";
import type { DriveCategory } from "@/app/lib/drive";

const TABS = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "perfil", label: "Perfil", icon: User },
  { id: "habilidades", label: "Habilidades", icon: Wrench },
  { id: "proyectos", label: "Proyectos", icon: FolderGit2 },
  { id: "certificaciones", label: "Certificaciones", icon: Award },
  { id: "contacto", label: "Contacto", icon: Mail },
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
    TABS.map(({ id, label, icon: Icon }) => {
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
          {label}
        </a>
      );
    });

  const footerLink = "flex items-center gap-1.5 rounded-md transition-colors hover:text-accent";

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#inicio" className="flex items-center gap-3 rounded-md p-1" aria-label="Ir al inicio">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-brand to-accent font-display text-sm font-bold text-white shadow-lg shadow-brand/25">
              WC
            </span>
            <span className="hidden font-display text-sm font-bold text-ink sm:block lg:hidden xl:block">
              Wilbert Cárdenas
            </span>
          </a>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
            {links(false)}
          </nav>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="menu-movil"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            className="rounded-md p-2 text-muted hover:text-ink lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {menuOpen && (
          <div id="menu-movil" className="animate-fade-in border-t border-line bg-surface lg:hidden">
            <nav aria-label="Navegación móvil" className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:px-6">
              {links(true)}
            </nav>
          </div>
        )}
      </header>

      <main id="contenido" className="flex-1">
        <div key={activeTab} className="tab-enter">
          {content[activeTab]}
        </div>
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