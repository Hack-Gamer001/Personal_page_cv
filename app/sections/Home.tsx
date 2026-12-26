"use client";

import {
  MapPin, Download, Github, Linkedin, ArrowDown,
  Server, Brain, Globe, Palette, Cpu
} from "lucide-react";
import SplitText from "../../components/SplitText";

interface StatsItem {
  label: string;
  value: string;
  gradient: string;
}

const STATS: StatsItem[] = [
  { label: "Años de experiencia", value: "6+", gradient: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)" },
  { label: "Proyectos completados", value: "30+", gradient: "linear-gradient(135deg, #8b5cf6 0%, #c084fc 100%)" },
  { label: "Tecnologías dominadas", value: "50+", gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)" },
  { label: "Servicios desplegados", value: "15+", gradient: "linear-gradient(135deg, #10b981 0%, #34d399 100%)" },
] as const;

interface TagItem {
  label: string;
  color: string;
}

const TAGS: ReadonlyArray<TagItem> = [
  { label: "Linux", color: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)" },
  { label: "DevOps", color: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)" },
  { label: "Proxmox VE", color: "linear-gradient(135deg, #ef4444 0%, #f87171 100%)" },
  { label: "Docker", color: "linear-gradient(135deg, #2563eb 0%, #60a5fa 100%)" },
  { label: "Python", color: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)" },
  { label: "YOLO", color: "linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)" },
  { label: "React", color: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)" },
  { label: "Next.js", color: "linear-gradient(135deg, #000000 0%, #4b5563 100%)" },
  { label: "TrueNAS", color: "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)" },
  { label: "Qwen2.5-VL", color: "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)" },
  { label: "Tailscale", color: "linear-gradient(135deg, #374151 0%, #6b7280 100%)" },
  { label: "Blender", color: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)" },
  { label: "LM Studio", color: "linear-gradient(135deg, #5b21b6 0%, #7c3aed 100%)" },
  { label: "n8n", color: "linear-gradient(135deg, #dc2626 0%, #f87171 100%)" },
  { label: "Stable Diffusion", color: "linear-gradient(135deg, #ec4899 0%, #f472b6 100%)" },
  { label: "Figma", color: "linear-gradient(135deg, #f472b6 0%, #a78bfa 100%)" },
] as const;

interface AreaItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  gradient: string;
  color: string;
  describe: string;
}

const AREAS: ReadonlyArray<AreaItem> = [
  {
    icon: Server,
    label: "Infraestructura",
    gradient: "linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)",
    color: "text-orange-400",
    describe: "Proxmox VE, Linux enterprise, redes y virtualización",
  },
  {
    icon: Brain,
    label: "IA Aplicada",
    gradient: "linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)",
    color: "text-purple-400",
    describe: "YOLO, Qwen2.5-VL, pipelines de visión computacional",
  },
  {
    icon: Globe,
    label: "Full Stack",
    gradient: "linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)",
    color: "text-blue-400",
    describe: "Next.js, React, Node.js, APIs REST, despliegue",
  },
  {
    icon: Palette,
    label: "Diseño & 3D",
    gradient: "linear-gradient(135deg, #ec4899 0%, #f472b6 100%)",
    color: "text-pink-400",
    describe: "Blender, Figma, UI/UX, motion graphics",
  },
  {
    icon: Cpu,
    label: "Automatización",
    gradient: "linear-gradient(135deg, #059669 0%, #10b981 100%)",
    color: "text-emerald-400",
    describe: "n8n, Docker, scripts de automatización",
  },
] as const;

const floatAnimations = `
  @keyframes float1 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(25px, -15px) scale(1.05); }
    66% { transform: translate(-10px, 10px) scale(0.98); }
  }
  @keyframes float2 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    33% { transform: translate(-15px, 20px) scale(0.95); }
    66% { transform: translate(20px, -5px) scale(1.02); }
  }
  @keyframes float3 {
    0%, 100% { transform: translate(0, 0) scale(1); }
    50% { transform: translate(12px, 12px) scale(1.08); }
  }
`;

const keyframes = `
  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
`;

const animationStyles = `
  ${floatAnimations}
  ${keyframes}
`;

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden flex flex-col">
      {/* Noise overlay para profundidad orgánica */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-10" />

      {/* ── BACKGROUND ── */}
      <div className="absolute inset-0 z-1 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40rem] h-[40rem] bg-blue-600/8 rounded-full blur-[120px]"
          style={{ animation: "float1 10s ease-in-out infinite", animationDelay: "-2s" }} />
        <div className="absolute top-[20%] right-[-15%] w-[36rem] h-[36rem] bg-purple-600/8 rounded-full blur-[120px]"
          style={{ animation: "float2 12s ease-in-out infinite", animationDelay: "-1s" }} />
        <div className="absolute bottom-[-10%] left-[20%] w-[30rem] h-[30rem] bg-cyan-500/8 rounded-full blur-[120px]"
          style={{ animation: "float3 9s ease-in-out infinite", animationDelay: "-3s" }} />

        <div className="absolute inset-0 opacity-[0.03] bg-grid pointer-events-none" />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 sm:px-10 lg:px-16 py-12 sm:py-16">

        {/* Badge de disponibilidad */}
        <div className="flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 mb-10">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-emerald-300 text-xs font-medium tracking-wide uppercase">Open to work</span>
        </div>

        {/* Avatar con halo */}
        <div className="relative mb-8" style={{ animation: "fadeInDown 0.8s ease-out 0.1s both" }}>
          <div className="absolute -inset-2 bg-gradient-to-br from-blue-500/40 to-purple-500/40 rounded-full blur-2xl opacity-60 animate-pulse" />
          <div className="relative h-32 w-32 md:h-40 md:w-40 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-[0_0_40px_-12px_rgba(59,130,246,0.6)] ring-2 ring-blue-500/30">
            <span className="text-white text-3xl md:text-4xl font-bold">WC</span>
          </div>
        </div>

        {/* Nombre */}
        <div style={{ animation: "fadeInUp 0.8s ease-out 0.2s both" }}>
          <SplitText
            text="Wilbert Junior Cárdenas Alejo"
            className="text-4xl md:text-6xl font-black text-white mb-3 text-center tracking-tight"
            delay={40} duration={0.4} ease="power3.out"
            splitType="chars" from={{ opacity: 0, y: 40 }} to={{ opacity: 1, y: 0 }}
            threshold={0.1} rootMargin="-60px" textAlign="center"
          />
          <SplitText
            text="Systems Engineer · DevOps · Applied AI · Full Stack"
            className="text-lg md:text-xl text-slate-400 mb-8 font-medium text-center tracking-wider"
            delay={30} duration={0.4} ease="power3.out"
            splitType="words" from={{ opacity: 0, y: 20 }} to={{ opacity: 1, y: 0 }}
            threshold={0.1} rootMargin="-60px" textAlign="center"
          />
        </div>

        {/* Ubicación */}
        <div className="flex items-center gap-2.5 text-slate-400 mb-10"
          style={{ animation: "fadeInUp 0.6s ease-out 0.35s both" }}>
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="text-sm">Cusco, Perú</span>
        </div>

        {/* Descripción */}
        <p className="text-base md:text-lg text-slate-300 max-w-2xl text-center leading-relaxed mb-14"
          style={{ animation: "fadeInUp 0.7s ease-out 0.45s both" }}>
          Ingeniero de Sistemas especializado en infraestructura Linux, virtualización,
          inteligencia artificial aplicada y desarrollo full stack. Construyo desde la
          capa de red hasta la interfaz de usuario.
        </p>

        {/* Áreas de expertise */}
        <div className="flex flex-wrap justify-center gap-4 mb-14"
          style={{ animation: "fadeInUp 0.7s ease-out 0.55s both" }}>
          {AREAS.map((area, i) => (
            <div key={i} className="glass-card flex items-center gap-3 px-5 py-2.5 cursor-default hover:scale-[1.02]">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
                style={{ backgroundImage: area.gradient }}
              >
                <area.icon className="h-4 w-4 text-white shrink-0" />
              </div>
              <div className="text-left">
                <span className="text-white text-sm font-semibold">{area.label}</span>
                <span className="text-slate-400 text-xs leading-tight">{area.describe}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16"
          style={{ animation: "fadeInUp 0.7s ease-out 0.65s both" }}>
          <a
            href="https://raw.githubusercontent.com/Hack-Gamer001/Personal_page_cv/main/cv/CV_Wilbert_Cardenas_DevOps_AI_IT.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="CV_Wilbert_Cardenas_DevOps_AI_IT.pdf"
            className="btn-primary px-8 py-4 text-sm font-semibold inline-flex items-center gap-2 uppercase tracking-wider"
          >
            <Download className="h-4 w-4" />
            Descargar CV
          </a>
          <a href="https://github.com/Hack-Gamer001" target="_blank" rel="noopener noreferrer"
            className="px-8 py-4 text-sm font-semibold inline-flex items-center gap-2 uppercase tracking-wider text-white/80 bg-white/5 border border-white/10 hover:bg-white/10 hover:text-white transition-all rounded-lg"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/wilbert-j001/" target="_blank" rel="noopener noreferrer"
            className="px-8 py-4 text-sm font-semibold inline-flex items-center gap-2 uppercase tracking-wider text-blue-300 bg-blue-500/10 border border-blue-500/20 hover:bg-blue-500/20 hover:text-blue-200 transition-all rounded-lg"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 text-slate-600"
          style={{ animation: "float 3s ease-in-out infinite 1.5s both" }}>
          <span className="text-[10px] uppercase tracking-widest">Explorar más</span>
          <ArrowDown className="h-4 w-4 animate-[bounce_2s_infinite]" />
        </div>

      </div>

      {/* ── TECH TAGS MARQUEE ── */}
      <div className="relative z-10 w-full overflow-hidden py-8 border-y border-white/5 bg-white/5 backdrop-blur-md">
        <div className="flex gap-6 w-max" style={{ animation: "marquee 28s linear infinite" }}>
          {[...TAGS, ...TAGS].map((tag, i) => (
            <span
              key={i}
              className="flex-shrink-0 px-5 py-2 rounded-full text-xs font-semibold text-white opacity-90 hover:opacity-100 transition-opacity shadow-sm"
              style={{ backgroundImage: tag.color }}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <div className="relative z-10 px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {STATS.map((stat, i) => (
            <div key={i} className="glass-card p-6 text-center"
              style={{ animation: `fadeInUp 0.6s ease-out ${0.15 * i + 0.75}s both` }}>
              <div className="relative">
                <div className={`absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition duration-500`} />
                <p
                  className="text-3xl md:text-4xl font-black mb-1 bg-clip-text text-transparent"
                  style={{ backgroundImage: stat.gradient }}
                >
                  {stat.value}
                </p>
              </div>
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{animationStyles}</style>
    </div>
  );
}
