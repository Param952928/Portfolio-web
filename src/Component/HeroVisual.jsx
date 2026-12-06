"use client";
import { useRef } from "react";
import Icon from "./Icons";

// CSS-3D hero: an isometric stack of frosted-glass panels (editor → API → database),
// glowing orbs between the layers that refract through the glass, floating info cards
// and a spinning logo cube. The whole stage tilts toward the pointer.

const ISO = "rotateX(54deg) rotateZ(-34deg)";
const FACE_CAMERA = "rotateZ(34deg) rotateX(-54deg)"; // undoes ISO so spheres stay round

function Layer({ z = 0, className = "", children, style }) {
  return (
    <div className={`absolute [transform-style:preserve-3d] ${className}`} style={{ transform: `translateZ(${z}px)`, ...style }}>
      {children}
    </div>
  );
}

function Glass({ className = "", children, delay = "0s" }) {
  return (
    <div
      className={`animate-float rounded-2xl border border-white/70 bg-white/75 px-4 py-3 shadow-[0_25px_50px_-20px_rgb(30_41_82/0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-surface/85 ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}

function Sphere({ size, tone = "accent", className = "", style }) {
  const tones = {
    accent: "radial-gradient(circle at 30% 28%, #eef2ff 0%, #a5b4fc 22%, #4f46e5 62%, #312e81 100%)",
    amber: "radial-gradient(circle at 30% 28%, #f0f9ff 0%, #7dd3fc 25%, #0ea5e9 65%, #075985 100%)",
    cream: "radial-gradient(circle at 30% 28%, #ffffff 0%, #f1f5f9 35%, #cbd5e1 70%, #94a3b8 100%)",
    ink: "radial-gradient(circle at 30% 28%, #64748b 0%, #1e293b 45%, #0f172a 100%)",
  };
  return (
    <div
      className={`rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: tones[tone],
        boxShadow: "0 30px 50px -18px rgb(30 41 82 / 0.40), inset -6px -10px 20px rgb(0 0 0 / 0.12)",
        ...style,
      }}
    />
  );
}

// A frosted glass slab with a visible edge (two stacked faces give it thickness).
function GlassPanel({ z, tint = "white", shift = [0, 0], children }) {
  const tints = {
    white: "from-white/60 via-white/25 to-white/10",
    warm: "from-white/70 via-[#eef2ff]/30 to-white/10",
  };
  return (
    <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: `translate3d(${shift[0]}%, ${shift[1]}%, ${z}px)` }}>
      <div
        className="absolute inset-0 rounded-[1.6rem] bg-gradient-to-br from-white/70 to-[#a5b4fc]/60 dark:from-white/15 dark:to-white/5"
        style={{ transform: "translateZ(-7px)" }}
      />
      <div
        className={`absolute inset-0 overflow-hidden rounded-[1.6rem] border border-white/80 bg-gradient-to-br ${tints[tint]} p-5 shadow-[0_40px_60px_-25px_rgb(30_41_82/0.45),inset_0_1px_0_rgb(255_255_255/0.9)] backdrop-blur-[6px] dark:border-white/15 dark:from-white/15 dark:via-white/5 dark:to-white/[0.03]`}
      >
        <div className="pointer-events-none absolute -left-1/4 -top-1/2 h-full w-[150%] rotate-12 bg-gradient-to-b from-white/50 to-transparent dark:from-white/10" />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

function Cube({ logos, size = 76 }) {
  const half = size / 2;
  const faces = [
    `rotateY(0deg) translateZ(${half}px)`,
    `rotateY(90deg) translateZ(${half}px)`,
    `rotateY(180deg) translateZ(${half}px)`,
    `rotateY(-90deg) translateZ(${half}px)`,
    `rotateX(90deg) translateZ(${half}px)`,
    `rotateX(-90deg) translateZ(${half}px)`,
  ];
  return (
    <div className="animate-cube relative [transform-style:preserve-3d]" style={{ width: size, height: size }}>
      {faces.map((t, i) => {
        const logo = logos[i % logos.length];
        return (
          <div
            key={i}
            className="absolute inset-0 grid place-items-center rounded-2xl border border-white/80 bg-gradient-to-br from-white/90 to-[#eef2ff]/80 shadow-[inset_0_0_18px_rgb(30_41_82/0.12)] [backface-visibility:hidden] dark:border-white/10 dark:from-surface-2 dark:to-surface"
            style={{ transform: t }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.img} alt="" width={34} height={34} className={`size-[34px] object-contain ${logo.invert ? "dark:invert" : ""}`} />
          </div>
        );
      })}
    </div>
  );
}

const codeLines = [
  [["text-[#4338ca]", "const "], ["text-fg", "app"], ["text-muted", " = "], ["text-[#0369a1]", "createApp"], ["text-muted", "()"]],
  [["text-[#4338ca]", "await "], ["text-fg", "app."], ["text-[#0369a1]", "deploy"], ["text-muted", "({"]],
  [["text-muted", "  region: "], ["text-[#15803d]", "'ap-south-1'"]],
  [["text-muted", "  tenants: "], ["text-[#7c3aed]", "Infinity"]],
  [["text-muted", "})"]],
];

const endpoints = [
  ["POST", "/api/tenants", "201"],
  ["GET", "/api/projects", "200"],
  ["WS", "/realtime", "live"],
];

function Orb({ z, className, size, tone }) {
  return (
    <div className={`absolute [transform-style:preserve-3d] ${className}`} style={{ transform: `translateZ(${z}px)` }}>
      <div style={{ transform: FACE_CAMERA }}>
        <Sphere size={size} tone={tone} />
      </div>
    </div>
  );
}

export default function HeroVisual({ stack, cubeLogos }) {
  const stage = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== "mouse" || !stage.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.current.style.setProperty("--ry", `${x * 18}deg`);
    stage.current.style.setProperty("--rx", `${-y * 14}deg`);
  };
  const onLeave = () => {
    stage.current?.style.setProperty("--ry", "0deg");
    stage.current?.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className="rise relative mx-auto w-full max-w-[380px] [perspective:1600px] sm:max-w-[460px] lg:max-w-[520px]"
      style={{ "--delay": "200ms" }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      aria-hidden="true"
    >
      <div
        ref={stage}
        className="relative aspect-square transition-transform duration-500 ease-out [transform-style:preserve-3d]"
        style={{ transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))" }}
      >
        {/* Isometric glass stack */}
        <div
          className="absolute left-1/2 top-[56%] -ml-[38%] -mt-[27%] h-[54%] w-[76%] [transform-style:preserve-3d]"
          style={{ transform: ISO }}
        >
          {/* vivid light plate under the stack: refracts through every glass layer */}
          <div
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#6366f1] via-[#38bdf8] to-[#8b5cf6] opacity-75 blur-2xl dark:opacity-50"
            style={{ transform: "translateZ(-30px)" }}
          />
          <div
            className="absolute -inset-16 rounded-full bg-[#c7d2fe]/60 blur-3xl"
            style={{ transform: "translateZ(-80px)" }}
          />

          {/* Database layer */}
          <GlassPanel z={0} shift={[-14, 16]}>
            <div className="flex items-center gap-2 font-mono text-[12px] font-medium text-fg/70">
              <Icon name="database" className="size-3.5 text-accent" /> tenants · postgres
            </div>
            <div className="mt-3 grid gap-1.5">
              {[92, 70, 84, 58].map((w, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent/70" />
                  <span className="h-2 rounded-full bg-fg/10" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </GlassPanel>

          <Orb z={45} className="left-[16%] top-[26%]" size={64} tone="accent" />
          <Orb z={135} className="right-[12%] top-[46%]" size={46} tone="amber" />

          {/* API layer */}
          <GlassPanel z={90}>
            <div className="flex items-center gap-2 font-mono text-[12px] font-medium text-fg/70">
              <Icon name="server" className="size-3.5 text-accent" /> api · node.js
            </div>
            <ul className="mt-3 grid gap-1.5 font-mono text-[12px] font-medium">
              {endpoints.map(([m, path, status]) => (
                <li key={path} className="flex items-center justify-between rounded-lg bg-white/50 px-2 py-1 dark:bg-white/5">
                  <span>
                    <span className="font-semibold text-accent">{m}</span> <span className="text-fg/80">{path}</span>
                  </span>
                  <span className="text-[#15803d]">{status}</span>
                </li>
              ))}
            </ul>
          </GlassPanel>

          {/* Editor layer */}
          <GlassPanel z={180} tint="warm" shift={[12, -14]}>
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[12px] text-fg/60">deploy.ts</span>
            </div>
            <pre className="mt-3 font-mono text-[12.5px] font-medium leading-[1.6]">
              {codeLines.map((line, i) => (
                <div key={i}>
                  <span className="mr-3 select-none text-muted/50">{i + 1}</span>
                  {line.map(([cls, txt], j) => (
                    <span key={j} className={cls}>
                      {txt}
                    </span>
                  ))}
                </div>
              ))}
            </pre>
          </GlassPanel>

          <Orb z={215} className="bottom-[12%] right-[8%]" size={28} tone="ink" />
        </div>

        {/* Background depth objects */}
        <Layer z={-160} className="right-0 top-4">
          <Sphere size={130} tone="cream" />
        </Layer>
        <Layer z={-100} className="bottom-6 left-0">
          <Sphere size={70} tone="amber" />
        </Layer>

        {/* Floating, depth-separated cards */}
        <Layer z={280} className="-right-2 top-[46%] hidden sm:block lg:-right-6">
          <Glass delay="-2s">
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted">Core stack</p>
            <div className="mt-2 flex -space-x-2">
              {stack.map((t) => (
                <span key={t.name} title={t.name} className="grid size-9 place-items-center rounded-full border-2 border-surface bg-surface-2 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.img} alt={t.name} width={18} height={18} className={`size-[18px] object-contain ${t.invert ? "dark:invert" : ""}`} />
                </span>
              ))}
            </div>
          </Glass>
        </Layer>

        {/* Spinning 3D logo cube */}
        <Layer z={240} className="right-[12%] top-0 hidden sm:block">
          <Cube logos={cubeLogos} />
        </Layer>
      </div>
    </div>
  );
}
