"use client";

import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMediaQuery } from "@/lib/useMediaQuery";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const ROUTE_LABELS: Record<string, string> = {
  "/": "INDEX",
  "/services": "SERVICES",
  "/projects": "ARCHIVE",
  "/writing": "WRITING",
  "/about": "DOSSIER",
};

type SurfaceTone = "dark" | "light" | "vermilion";

const SECTION_LABELS: Record<string, string> = {
  home: "01 · HERO",
  manifesto: "02 · PRINCIPLES",
  projects: "03 · WORKS",
  capabilities: "04 · CAPABILITIES",
  journey: "05 · TRAJECTORY",
  credentials: "06 · CREDENTIALS",
  contact: "07 · CONTACT",
};

const SECTION_TONES: Record<string, SurfaceTone> = {
  home: "vermilion",
  manifesto: "light",
  projects: "dark",
  capabilities: "light",
  journey: "dark",
  credentials: "light",
  contact: "vermilion",
};

function ScrollChoreography({ isTouchDevice }: { isTouchDevice: boolean }) {
  const pathname = usePathname();
  const lenis = useLenis();
  const prevPathRef = useRef(pathname);

  // Active section telemetry & surface tone (zero per-frame DOM/style reads)
  const [activeCoord, setActiveCoord] = useState<string>("01 · HERO");
  const [railTone, setRailTone] = useState<SurfaceTone>("vermilion");

  // Global top progress datum line
  const datumBarRef = useRef<HTMLDivElement | null>(null);

  // Right-edge vertical telemetry rail refs (2xl+ only)
  const railFillRef = useRef<HTMLDivElement | null>(null);
  const railPctRef = useRef<HTMLSpanElement | null>(null);
  const lastPctRef = useRef<number>(-1);
  const is2xlRef = useRef<boolean>(false);

  // Overscroll edge tension refs (desktop wheel only)
  const topFumeRef = useRef<HTMLDivElement | null>(null);
  const topSeamRef = useRef<HTMLDivElement | null>(null);
  const topLabelRef = useRef<HTMLDivElement | null>(null);

  const bottomFumeRef = useRef<HTMLDivElement | null>(null);
  const bottomSeamRef = useRef<HTMLDivElement | null>(null);
  const bottomLabelRef = useRef<HTMLDivElement | null>(null);

  // Cached velocity-frame elements (populated once per route on desktop)
  const velocityFramesRef = useRef<Array<{ el: HTMLElement; dir: number }>>([]);
  const velocitySettleRef = useRef<number | null>(null);

  // Track 2xl viewport breakpoint so rail DOM is untouched on smaller viewports
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1536px)");
    const sync = () => {
      is2xlRef.current = mq.matches;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Cache velocity frames once per route on desktop (zero per-frame querySelectorAll)
  useEffect(() => {
    if (isTouchDevice) {
      velocityFramesRef.current = [];
      return;
    }

    const frames = Array.from(
      document.querySelectorAll<HTMLElement>("[data-velocity-frame]")
    );
    velocityFramesRef.current = frames.map((el) => ({
      el,
      dir: el.dataset.velocityFrame === "-1" ? -1 : 1,
    }));

    return () => {
      velocityFramesRef.current.forEach(({ el }) => {
        el.style.translate = "";
      });
      velocityFramesRef.current = [];
      if (velocitySettleRef.current !== null) {
        window.clearTimeout(velocitySettleRef.current);
        velocitySettleRef.current = null;
      }
    };
  }, [pathname, isTouchDevice]);

  // Desktop: Sync GSAP ScrollTrigger + Top Datum Bar + 2xl Rail + Cached Velocity Frames
  useLenis(({ progress, velocity }) => {
    ScrollTrigger.update();
    const clamped = Math.min(1, Math.max(0, progress || 0));

    if (datumBarRef.current) {
      datumBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }

    if (is2xlRef.current) {
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${clamped.toFixed(4)})`;
      }
      const pct = Math.round(clamped * 100);
      if (railPctRef.current && pct !== lastPctRef.current) {
        lastPctRef.current = pct;
        railPctRef.current.textContent = `${String(pct).padStart(2, "0")}%`;
      }
    }

    const frames = velocityFramesRef.current;
    if (frames.length > 0) {
      const clampedVel = Math.max(-3.5, Math.min(3.5, (velocity || 0) * 0.14));
      for (let i = 0; i < frames.length; i++) {
        frames[i].el.style.translate = `0px ${(clampedVel * frames[i].dir).toFixed(2)}px`;
      }

      if (velocitySettleRef.current !== null) {
        window.clearTimeout(velocitySettleRef.current);
      }
      velocitySettleRef.current = window.setTimeout(() => {
        for (let i = 0; i < frames.length; i++) {
          frames[i].el.style.translate = "0px 0px";
        }
      }, 120);
    }
  });

  // Mobile Touch Fast-Path: rAF-coalesced passive native scroll progress for 2px datum bar
  useEffect(() => {
    if (!isTouchDevice) return;

    let rafPending = false;
    const updateProgress = () => {
      rafPending = false;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const clamped = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      if (datumBarRef.current) {
        datumBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, [isTouchDevice, pathname]);

  // Initialize GPU transform origins once (desktop overscroll & rails)
  useEffect(() => {
    if (datumBarRef.current) {
      datumBarRef.current.style.transformOrigin = "left center";
      datumBarRef.current.style.transform = "scaleX(0)";
    }
    if (isTouchDevice) return;

    const ctx = gsap.context(() => {
      if (railFillRef.current) {
        railFillRef.current.style.transformOrigin = "top center";
        railFillRef.current.style.transform = "scaleY(0)";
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
  }, [isTouchDevice]);

  // Track active section coordinate & adaptive rail tone via IntersectionObserver (zero reflows)
  useEffect(() => {
    if (isTouchDevice) return;

    if (pathname !== "/") {
      const base =
        ROUTE_LABELS[pathname] ||
        (pathname.startsWith("/projects/")
          ? "EXHIBIT"
          : pathname.startsWith("/writing/")
          ? "ESSAY"
          : "INDEX");
      setActiveCoord(base);
      setRailTone("dark");
      return;
    }

    setActiveCoord("01 · HERO");
    setRailTone("vermilion");

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section[id]")
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          const id = visible.target.id;
          setActiveCoord(SECTION_LABELS[id] || id.toUpperCase());
          setRailTone(SECTION_TONES[id] || "dark");
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.1, 0.35] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname, isTouchDevice]);

  // Architectural Overscroll Edge Tension (Desktop Wheel Only)
  useEffect(() => {
    if (isTouchDevice) return;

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
  }, [isTouchDevice]);

  // Staggered Editorial GSAP ScrollTrigger Choreography
  // Skips sections with data-scroll-reveal="custom" to prevent double-animation & mobile entry stutter
  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        const sections = Array.from(
          document.querySelectorAll<HTMLElement>("main section[id]")
        ).filter(
          (el) => el.id !== "home" && el.dataset.scrollReveal !== "custom"
        );

        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.85) return;

          const innerContainer =
            section.querySelector<HTMLElement>(":scope > div");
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
      lastPctRef.current = 0;
      if (datumBarRef.current) {
        datumBarRef.current.style.transform = "scaleX(0)";
      }
      if (railFillRef.current) {
        railFillRef.current.style.transform = "scaleY(0)";
      }
      if (railPctRef.current) {
        railPctRef.current.textContent = "00%";
      }
      if (!window.location.hash) {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      } else {
        const target = document.querySelector<HTMLElement>(window.location.hash);
        if (target) {
          if (lenis) {
            lenis.scrollTo(target, { offset: -96, duration: 1.0 });
          } else {
            const top =
              target.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          }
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
        const targetEl = document.querySelector<HTMLElement>(href);
        if (targetEl) {
          e.preventDefault();
          window.history.pushState(null, "", href);
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -96, duration: 1.0 });
          } else {
            const top =
              targetEl.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
          }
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

      {/* Desktop-Only Telemetry Rail & Overscroll Edge Tension */}
      {!isTouchDevice && (
        <>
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
            DATUM · 00.0%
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
            TERMINUS · 100%
          </div>
        </>
      )}
    </>
  );
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const isCoarseTouch = useMediaQuery("(hover: none) and (pointer: coarse)");
  const lenisRef = useRef<LenisRef | null>(null);

  // Unify Lenis RAF onto GSAP's single ticker clock on desktop (zero 1-frame parallax drift)
  useEffect(() => {
    if (isCoarseTouch) return;

    const update = (time: number) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [isCoarseTouch]);

  // Native 120Hz hardware momentum scroll on touch devices
  if (isCoarseTouch) {
    return (
      <>
        <ScrollChoreography isTouchDevice />
        {children}
      </>
    );
  }

  return (
    <ReactLenis
      root
      ref={lenisRef}
      autoRaf={false}
      options={{
        lerp: 0.09,
        duration: 0.95,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.0,
        syncTouch: false,
      }}
    >
      <ScrollChoreography isTouchDevice={false} />
      {children}
    </ReactLenis>
  );
}
