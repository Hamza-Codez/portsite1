"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const ROUTE_LABELS: Record<string, string> = {
  "/": "INDEX",
  "/services": "SERVICES",
  "/projects": "ARCHIVE",
  "/writing": "WRITING",
  "/about": "DOSSIER",
};

type SurfaceTone = "dark" | "light" | "vermilion";

function detectSurfaceToneAtRail(): SurfaceTone {
  if (typeof window === "undefined") return "dark";
  const x = Math.max(8, window.innerWidth - 20);
  const y = Math.round(window.innerHeight / 2);
  const stack = document.elementsFromPoint(x, y);

  for (const el of stack) {
    if (el instanceof HTMLElement && el.dataset.scrollRail === "true") continue;
    const bg = window.getComputedStyle(el).backgroundColor;
    if (!bg || bg === "transparent" || bg === "rgba(0, 0, 0, 0)") continue;

    const match = bg.match(
      /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/
    );
    if (!match) continue;

    const r = Number(match[1]);
    const g = Number(match[2]);
    const b = Number(match[3]);
    const a = match[4] !== undefined ? Number(match[4]) : 1;
    if (a < 0.25) continue;

    // Vermilion red surface (#E63216 or similar high-R low-G/B)
    if (r > 180 && g < 95 && b < 75) return "vermilion";

    // Perceived luminance (0..1)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.55 ? "light" : "dark";
  }

  return "dark";
}

function ScrollChoreography() {
  const pathname = usePathname();
  const lenis = useLenis();
  const prevPathRef = useRef(pathname);

  // Active section telemetry & live adaptive surface tone for right-edge rail
  const [activeCoord, setActiveCoord] = useState<string>("00 / HERO");
  const [railTone, setRailTone] = useState<SurfaceTone>("dark");
  const railToneRef = useRef<SurfaceTone>("dark");

  // Global top progress datum line
  const datumBarRef = useRef<HTMLDivElement | null>(null);

  // Right-edge vertical telemetry rail refs (zero React re-renders per scroll frame)
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railPctRef = useRef<HTMLSpanElement | null>(null);

  // Overscroll edge tension refs (top & bottom)
  const topFumeRef = useRef<HTMLDivElement | null>(null);
  const topSeamRef = useRef<HTMLDivElement | null>(null);
  const topLabelRef = useRef<HTMLDivElement | null>(null);

  const bottomFumeRef = useRef<HTMLDivElement | null>(null);
  const bottomSeamRef = useRef<HTMLDivElement | null>(null);
  const bottomLabelRef = useRef<HTMLDivElement | null>(null);

  const syncRailTone = () => {
    const next = detectSurfaceToneAtRail();
    if (next !== railToneRef.current) {
      railToneRef.current = next;
      setRailTone(next);
    }
  };

  // Velocity-linked gallery micro-parallax settle timer
  const velocitySettleRef = useRef<number | null>(null);

  // Sync GSAP ScrollTrigger + Top Datum Bar + Right-Edge Telemetry Rail + Velocity Micro-Parallax
  useLenis(({ progress, velocity }) => {
    ScrollTrigger.update();
    const clamped = Math.min(1, Math.max(0, progress || 0));

    if (datumBarRef.current) {
      gsap.set(datumBarRef.current, { scaleX: clamped });
    }
    if (railFillRef.current) {
      gsap.set(railFillRef.current, { scaleY: clamped });
    }
    if (railPctRef.current) {
      railPctRef.current.textContent = `${String(
        Math.round(clamped * 100)
      ).padStart(2, "0")}%`;
    }
    syncRailTone();

    // Subtle damped velocity-linked micro-parallax on gallery frames (±3.5px max)
    const frames = document.querySelectorAll<HTMLElement>("[data-velocity-frame]");
    if (frames.length > 0) {
      const clampedVel = Math.max(-3.5, Math.min(3.5, (velocity || 0) * 0.14));
      frames.forEach((frame) => {
        const dir = frame.dataset.velocityFrame === "-1" ? -1 : 1;
        gsap.to(frame, {
          y: clampedVel * dir,
          duration: 0.3,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      if (velocitySettleRef.current !== null) {
        window.clearTimeout(velocitySettleRef.current);
      }
      velocitySettleRef.current = window.setTimeout(() => {
        frames.forEach((frame) => {
          gsap.to(frame, {
            y: 0,
            duration: 0.45,
            ease: "power3.out",
            overwrite: "auto",
          });
        });
      }, 120);
    }
  });

  // Initialize GPU transforms via GSAP (Tailwind v4-safe)
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (datumBarRef.current) {
        gsap.set(datumBarRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });
      }
      if (railFillRef.current) {
        gsap.set(railFillRef.current, {
          scaleY: 0,
          transformOrigin: "top center",
        });
      }
      if (topFumeRef.current) {
        gsap.set(topFumeRef.current, {
          opacity: 0,
          scaleY: 0.65,
          transformOrigin: "top center",
        });
      }
      if (topSeamRef.current) {
        gsap.set(topSeamRef.current, {
          scaleX: 0,
          opacity: 0,
          transformOrigin: "center center",
        });
      }
      if (topLabelRef.current) {
        gsap.set(topLabelRef.current, { opacity: 0, y: -8 });
      }

      if (bottomFumeRef.current) {
        gsap.set(bottomFumeRef.current, {
          opacity: 0,
          scaleY: 0.65,
          transformOrigin: "bottom center",
        });
      }
      if (bottomSeamRef.current) {
        gsap.set(bottomSeamRef.current, {
          scaleX: 0,
          opacity: 0,
          transformOrigin: "center center",
        });
      }
      if (bottomLabelRef.current) {
        gsap.set(bottomLabelRef.current, { opacity: 0, y: 8 });
      }
    });

    return () => ctx.revert();
  }, []);

  // Track active section coordinate & initial surface tone for right-edge telemetry rail
  useEffect(() => {
    const toneRaf = window.requestAnimationFrame(syncRailTone);

    if (pathname !== "/") {
      const base =
        ROUTE_LABELS[pathname] ||
        (pathname.startsWith("/projects/")
          ? "EXHIBIT"
          : pathname.startsWith("/writing/")
          ? "ESSAY"
          : "INDEX");
      setActiveCoord(base);
      return () => window.cancelAnimationFrame(toneRaf);
    }

    setActiveCoord("00 / HERO");
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]")
    );
    if (sections.length === 0) return;

    const sectionLabels: Record<string, string> = {
      home: "00 / HERO",
      manifesto: "01 / ETHOS",
      projects: "02 / WORKS",
      capabilities: "03 / CRAFT",
      journey: "04 / JOURNEY",
      credentials: "05 / CREDENTIALS",
      contact: "06 / DIRECT",
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveCoord(
            sectionLabels[visible.target.id] ||
              visible.target.id.toUpperCase()
          );
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => {
      window.cancelAnimationFrame(toneRaf);
      observer.disconnect();
    };
  }, [pathname]);

  // Architectural Overscroll Edge Tension (Top & Bottom Viewport Boundaries)
  useEffect(() => {
    let topTension = 0;
    let bottomTension = 0;
    let releaseTimer: number | null = null;

    const releaseEdgeTension = () => {
      topTension = 0;
      bottomTension = 0;

      if (topFumeRef.current) {
        gsap.to(topFumeRef.current, {
          opacity: 0,
          scaleY: 0.65,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (topSeamRef.current) {
        gsap.to(topSeamRef.current, {
          scaleX: 0,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (topLabelRef.current) {
        gsap.to(topLabelRef.current, {
          opacity: 0,
          y: -8,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      }

      if (bottomFumeRef.current) {
        gsap.to(bottomFumeRef.current, {
          opacity: 0,
          scaleY: 0.65,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (bottomSeamRef.current) {
        gsap.to(bottomSeamRef.current, {
          scaleX: 0,
          opacity: 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (bottomLabelRef.current) {
        gsap.to(bottomLabelRef.current, {
          opacity: 0,
          y: 8,
          duration: 0.4,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
    };

    const handleWheel = (e: WheelEvent) => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );

      const atTopOverscroll = scrollY <= 1 && e.deltaY < 0;
      const atBottomOverscroll =
        maxScroll > 20 && scrollY >= maxScroll - 2 && e.deltaY > 0;

      if (!atTopOverscroll && !atBottomOverscroll) {
        return;
      }

      if (atTopOverscroll) {
        topTension = Math.min(1, topTension + Math.abs(e.deltaY) / 380);

        if (topFumeRef.current) {
          gsap.to(topFumeRef.current, {
            opacity: 0.25 + topTension * 0.7,
            scaleY: 0.72 + topTension * 0.42,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
        if (topSeamRef.current) {
          gsap.to(topSeamRef.current, {
            scaleX: 0.16 + topTension * 0.84,
            opacity: 1,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
        if (topLabelRef.current && topTension > 0.22) {
          gsap.to(topLabelRef.current, {
            opacity: Math.min(0.95, topTension),
            y: 0,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }

      if (atBottomOverscroll) {
        bottomTension = Math.min(1, bottomTension + Math.abs(e.deltaY) / 380);

        if (bottomFumeRef.current) {
          gsap.to(bottomFumeRef.current, {
            opacity: 0.25 + bottomTension * 0.7,
            scaleY: 0.72 + bottomTension * 0.42,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
        if (bottomSeamRef.current) {
          gsap.to(bottomSeamRef.current, {
            scaleX: 0.16 + bottomTension * 0.84,
            opacity: 1,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
        if (bottomLabelRef.current && bottomTension > 0.22) {
          gsap.to(bottomLabelRef.current, {
            opacity: Math.min(0.95, bottomTension),
            y: 0,
            duration: 0.24,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }

      if (releaseTimer !== null) {
        window.clearTimeout(releaseTimer);
      }
      releaseTimer = window.setTimeout(releaseEdgeTension, 150);
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (releaseTimer !== null) {
        window.clearTimeout(releaseTimer);
      }
    };
  }, []);

  // Staggered Editorial GSAP ScrollTrigger Choreography (clearProps keeps sticky safe)
  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        const sections = Array.from(
          document.querySelectorAll<HTMLElement>("main section[id]")
        ).filter((el) => el.id !== "home");

        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.85) return;

          // Collect primary editorial blocks inside the section for staggered reveal
          const innerContainer = section.querySelector<HTMLElement>(":scope > div");
          const targets = innerContainer
            ? Array.from(innerContainer.children).filter(
                (child): child is HTMLElement => child instanceof HTMLElement
              )
            : [section];

          const revealNodes = targets.length > 0 ? targets : [section];

          gsap.fromTo(
            revealNodes,
            { y: 22, opacity: 0.001 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: section,
                start: "top 86%",
                once: true,
              },
            }
          );
        });

        ScrollTrigger.refresh();
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
    };
  }, [pathname]);

  // Route-change scroll handling
  useEffect(() => {
    if (prevPathRef.current !== pathname) {
      prevPathRef.current = pathname;
      if (datumBarRef.current) {
        gsap.set(datumBarRef.current, { scaleX: 0 });
      }
      if (railFillRef.current) {
        gsap.set(railFillRef.current, { scaleY: 0 });
      }
      if (railPctRef.current) {
        railPctRef.current.textContent = "00%";
      }
      if (!window.location.hash) {
        lenis?.scrollTo(0, { immediate: true });
      } else {
        const target = document.querySelector(window.location.hash);
        if (target) {
          lenis?.scrollTo(target as HTMLElement, {
            offset: -96,
            duration: 1.0,
          });
        }
      }
    }
  }, [pathname, lenis]);

  // Global smooth in-page hash anchor link interception
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (href && href.startsWith("#") && href.length > 1) {
        const targetEl = document.querySelector(href);
        if (targetEl) {
          e.preventDefault();
          window.history.pushState(null, "", href);
          lenis?.scrollTo(targetEl as HTMLElement, {
            offset: -96,
            duration: 1.0,
          });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, [lenis]);

  return (
    <>
      {/* Global 2px Vermilion Scroll Progress Datum */}
      <div
        ref={datumBarRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] bg-[#E63216] z-[70] select-none"
      />

      {/* Right-Edge Architectural Scroll-Datum Telemetry Rail (Surface-Adaptive) */}
      <aside
        data-scroll-rail="true"
        aria-hidden="true"
        className="pointer-events-none fixed right-3 top-1/2 -translate-y-1/2 z-[55] hidden 2xl:flex flex-col items-center gap-3 select-none"
      >
        <span
          className={`font-mono text-[11px] font-medium uppercase tracking-[0.08em] whitespace-nowrap transition-colors duration-200 ${
            railTone === "dark" ? "text-[#FFFFFF]" : "text-[#0A0A0B]"
          }`}
          style={{ writingMode: "vertical-rl" }}
        >
          {activeCoord}
        </span>

        <div
          className={`relative w-px h-24 overflow-hidden transition-colors duration-200 ${
            railTone === "dark"
              ? "bg-[rgba(244,243,239,0.22)]"
              : railTone === "light"
              ? "bg-[rgba(10,10,11,0.22)]"
              : "bg-[rgba(10,10,11,0.30)]"
          }`}
        >
          <div
            ref={railFillRef}
            className={`absolute inset-0 transition-colors duration-200 ${
              railTone === "vermilion" ? "bg-[#0A0A0B]" : "bg-[#E63216]"
            }`}
          />
        </div>

        <span
          ref={railPctRef}
          className={`font-mono tabular-nums text-[11px] font-medium uppercase tracking-[0.08em] transition-colors duration-200 ${
            railTone === "vermilion" ? "text-[#0A0A0B]" : "text-[#E63216]"
          }`}
        >
          00%
        </span>
      </aside>

      {/* Top Boundary Overscroll Edge Tension */}
      <div
        ref={topFumeRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[110px] z-[65] select-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 100% at 50% 0%, rgba(230, 50, 22, 0.34) 0%, rgba(230, 50, 22, 0.11) 46%, transparent 78%)",
        }}
      />
      <div
        ref={topSeamRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] bg-[#E63216] z-[75] select-none"
      />
      <div
        ref={topLabelRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-2.5 left-1/2 -translate-x-1/2 z-[75] px-2.5 py-0.5 bg-[#0A0A0B] border border-[#E63216] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] select-none rounded-none"
      >
        DATUM // 00.0%
      </div>

      {/* Bottom Boundary Overscroll Edge Tension */}
      <div
        ref={bottomFumeRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-[110px] z-[65] select-none"
        style={{
          background:
            "radial-gradient(ellipse 68% 100% at 50% 100%, rgba(230, 50, 22, 0.36) 0%, rgba(230, 50, 22, 0.12) 46%, transparent 78%)",
        }}
      />
      <div
        ref={bottomSeamRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 right-0 h-[2px] bg-[#E63216] z-[75] select-none"
      />
      <div
        ref={bottomLabelRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-[max(0.625rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-[75] px-2.5 py-0.5 bg-[#0A0A0B] border border-[#E63216] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] select-none rounded-none"
      >
        TERMINUS // 100%
      </div>
    </>
  );
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        duration: 1.0,
        smoothWheel: true,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.0,
        syncTouch: false,
      }}
    >
      <ScrollChoreography />
      {children}
    </ReactLenis>
  );
}
