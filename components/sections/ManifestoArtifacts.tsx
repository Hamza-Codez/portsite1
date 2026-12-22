"use client";

import * as React from "react";
import gsap from "gsap";

interface ArtifactProps {
  isHovered: boolean;
  isVisible: boolean;
}

/**
 * 01 · SPECIFICATION — Realistic 3D Isometric Layered Architecture Stack
 * 3 multi-face extruded slabs (2 anodized dark-zinc + 1 International Vermilion top)
 * with staggered harmonic levitation, traveling side contract pulses, and
 * exploded-view CAD Z-axis separation on hover.
 */
export function DomainModels3D({ isHovered, isVisible }: ArtifactProps) {
  const rootRef = React.useRef<SVGSVGElement | null>(null);
  const topSlabRef = React.useRef<SVGGElement | null>(null);
  const midSlabRef = React.useRef<SVGGElement | null>(null);
  const botSlabRef = React.useRef<SVGGElement | null>(null);
  const pulseLeftRef = React.useRef<SVGCircleElement | null>(null);
  const pulseRightRef = React.useRef<SVGCircleElement | null>(null);
  const beaconLeftRef = React.useRef<SVGCircleElement | null>(null);
  const beaconRightRef = React.useRef<SVGCircleElement | null>(null);
  const idleTlRef = React.useRef<gsap.core.Timeline | null>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1 });

      // Staggered 3D vertical harmonic breath across the 3 isometric slabs
      if (topSlabRef.current) {
        tl.to(
          topSlabRef.current,
          { y: -5, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 },
          0
        );
      }
      if (midSlabRef.current) {
        tl.to(
          midSlabRef.current,
          { y: -3, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 },
          0.22
        );
      }
      if (botSlabRef.current) {
        tl.to(
          botSlabRef.current,
          { y: -1.5, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: 1 },
          0.42
        );
      }

      // Contract validation packets traveling inward along left & right dashed rails
      if (pulseLeftRef.current) {
        tl.fromTo(
          pulseLeftRef.current,
          { attr: { cx: 34 }, opacity: 0 },
          {
            attr: { cx: 88 },
            opacity: 1,
            duration: 1.1,
            ease: "power2.inOut",
          },
          0.25
        ).to(pulseLeftRef.current, { opacity: 0, duration: 0.25 }, 1.25);
      }

      if (pulseRightRef.current) {
        tl.fromTo(
          pulseRightRef.current,
          { attr: { cx: 226 }, opacity: 0 },
          {
            attr: { cx: 172 },
            opacity: 1,
            duration: 1.1,
            ease: "power2.inOut",
          },
          0.65
        ).to(pulseRightRef.current, { opacity: 0, duration: 0.25 }, 1.65);
      }

      if (beaconLeftRef.current && beaconRightRef.current) {
        tl.to(
          [beaconLeftRef.current, beaconRightRef.current],
          {
            scale: 1.35,
            transformOrigin: "center center",
            duration: 0.55,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 1,
          },
          0.2
        );
      }

      idleTlRef.current = tl;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!idleTlRef.current) return;
    if (isVisible) {
      idleTlRef.current.play();
    } else {
      idleTlRef.current.pause();
    }
  }, [isVisible]);

  // Exploded 3D CAD separation on hover
  React.useEffect(() => {
    if (topSlabRef.current) {
      gsap.to(topSlabRef.current, {
        y: isHovered ? -11 : 0,
        duration: 0.48,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (midSlabRef.current) {
      gsap.to(midSlabRef.current, {
        y: isHovered ? -2 : 0,
        duration: 0.48,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (botSlabRef.current) {
      gsap.to(botSlabRef.current, {
        y: isHovered ? 6 : 0,
        duration: 0.48,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (idleTlRef.current) {
      idleTlRef.current.timeScale(isHovered ? 1.35 : 1);
    }
  }, [isHovered]);

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 260 190"
      className="w-full max-w-[240px] h-auto overflow-visible select-none"
      aria-hidden="true"
    >
      <defs>
        {/* Top Vermilion 3D Slab Gradients */}
        <linearGradient id="slab-red-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5B3D" />
          <stop offset="55%" stopColor="#E63216" />
          <stop offset="100%" stopColor="#C4220B" />
        </linearGradient>
        <linearGradient id="slab-red-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D62A10" />
          <stop offset="100%" stopColor="#8F1707" />
        </linearGradient>
        <linearGradient id="slab-red-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A61D09" />
          <stop offset="100%" stopColor="#661005" />
        </linearGradient>

        {/* Dark Zinc / Obsidian 3D Slab Gradients */}
        <linearGradient id="slab-dark-top" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5B5F6D" />
          <stop offset="55%" stopColor="#353944" />
          <stop offset="100%" stopColor="#20232B" />
        </linearGradient>
        <linearGradient id="slab-dark-left" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#23252C" />
          <stop offset="100%" stopColor="#14161B" />
        </linearGradient>
        <linearGradient id="slab-dark-right" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#17191E" />
          <stop offset="100%" stopColor="#0C0D10" />
        </linearGradient>

        {/* Ground Shadow */}
        <radialGradient id="slab-ground-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.82" />
          <stop offset="65%" stopColor="#000000" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient Ground Shadow */}
      <ellipse cx="130" cy="158" rx="64" ry="20" fill="url(#slab-ground-shadow)" />

      {/* Left & Right Dashed Contract Rails */}
      <line
        x1="34"
        y1="104"
        x2="86"
        y2="104"
        stroke="#E63216"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      <line
        x1="174"
        y1="104"
        x2="226"
        y2="104"
        stroke="#E63216"
        strokeOpacity="0.55"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      <circle ref={beaconLeftRef} cx="32" cy="104" r="3.4" fill="#E63216" />
      <circle ref={beaconRightRef} cx="228" cy="104" r="3.4" fill="#E63216" />

      {/* Traveling Data Pulses */}
      <circle ref={pulseLeftRef} cx="34" cy="104" r="2.4" fill="#FF7B5E" opacity="0" />
      <circle ref={pulseRightRef} cx="226" cy="104" r="2.4" fill="#FF7B5E" opacity="0" />

      {/* BOTTOM SLAB (Layer 3 — Persistence / SQL) */}
      <g ref={botSlabRef}>
        <polygon points="130,104 186,130 130,156 74,130" fill="url(#slab-dark-top)" />
        <polygon points="74,130 130,156 130,168 74,142" fill="url(#slab-dark-left)" />
        <polygon points="186,130 130,156 130,168 186,142" fill="url(#slab-dark-right)" />
        <polyline
          points="74,130 130,104 186,130"
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1"
        />
      </g>

      {/* MIDDLE SLAB (Layer 2 — Validation / Contracts) */}
      <g ref={midSlabRef}>
        <polygon points="130,78 186,104 130,130 74,104" fill="url(#slab-dark-top)" />
        <polygon points="74,104 130,130 130,142 74,116" fill="url(#slab-dark-left)" />
        <polygon points="186,104 130,130 130,142 186,116" fill="url(#slab-dark-right)" />
        <polyline
          points="74,104 130,78 186,104"
          fill="none"
          stroke="rgba(255,255,255,0.42)"
          strokeWidth="1.05"
        />
      </g>

      {/* TOP SLAB (Layer 1 — Vermilion Domain Schema) */}
      <g ref={topSlabRef}>
        <polygon points="130,44 186,70 130,96 74,70" fill="url(#slab-red-top)" />
        <polygon points="74,70 130,96 130,109 74,83" fill="url(#slab-red-left)" />
        <polygon points="186,70 130,96 130,109 186,83" fill="url(#slab-red-right)" />
        {/* Crisp Specular Top Rim */}
        <polyline
          points="74,70 130,44 186,70"
          fill="none"
          stroke="rgba(255,214,204,0.65)"
          strokeWidth="1.05"
        />
        <line
          x1="130"
          y1="96"
          x2="130"
          y2="109"
          stroke="rgba(255,160,140,0.28)"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
}

/**
 * 02 · DETERMINISM — 3D Machined State Machine Nodes (IDLE -> VALID -> DONE)
 * Three 3D domed dark-zinc state chambers linked by a tensioned horizontal rail,
 * driven by a sequenced Vermilion validation pulse cycling deterministically.
 */
export function StateMachine3D({ isHovered, isVisible }: ArtifactProps) {
  const rootRef = React.useRef<SVGSVGElement | null>(null);
  const node0Ref = React.useRef<SVGGElement | null>(null);
  const node1Ref = React.useRef<SVGGElement | null>(null);
  const node2Ref = React.useRef<SVGGElement | null>(null);
  const ring0Ref = React.useRef<SVGCircleElement | null>(null);
  const ring1Ref = React.useRef<SVGCircleElement | null>(null);
  const ring2Ref = React.useRef<SVGCircleElement | null>(null);
  const pulseRef = React.useRef<SVGCircleElement | null>(null);
  const trailRef = React.useRef<SVGLineElement | null>(null);
  const tlRef = React.useRef<gsap.core.Timeline | null>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.45 });

      const rings = [ring0Ref.current, ring1Ref.current, ring2Ref.current];
      gsap.set(rings, { strokeOpacity: 0.16 });
      if (pulseRef.current) gsap.set(pulseRef.current, { attr: { cx: 52 }, opacity: 0 });
      if (trailRef.current) gsap.set(trailRef.current, { attr: { x1: 52, x2: 52 }, opacity: 0 });

      // Stage 1: IDLE activates
      if (ring0Ref.current && node0Ref.current) {
        tl.to(ring0Ref.current, { strokeOpacity: 0.85, duration: 0.3, ease: "power2.out" }, 0)
          .to(
            node0Ref.current,
            { scale: 1.05, transformOrigin: "52px 95px", duration: 0.28, yoyo: true, repeat: 1, ease: "sine.inOut" },
            0
          );
      }

      // Transit 1: IDLE -> VALID
      if (pulseRef.current && trailRef.current) {
        tl.set(pulseRef.current, { attr: { cx: 52 }, opacity: 1 }, 0.45)
          .set(trailRef.current, { attr: { x1: 52, x2: 52 }, opacity: 0.9 }, 0.45)
          .to(pulseRef.current, { attr: { cx: 130 }, duration: 0.52, ease: "power2.inOut" }, 0.45)
          .to(trailRef.current, { attr: { x2: 130 }, duration: 0.52, ease: "power2.inOut" }, 0.45)
          .to(trailRef.current, { attr: { x1: 130 }, opacity: 0, duration: 0.25 }, 0.92);
      }

      // Stage 2: VALID gates & glows Vermilion
      if (ring0Ref.current) {
        tl.to(ring0Ref.current, { strokeOpacity: 0.2, duration: 0.3 }, 0.95);
      }
      if (ring1Ref.current && node1Ref.current) {
        tl.to(ring1Ref.current, { strokeOpacity: 1, duration: 0.28, ease: "power2.out" }, 0.95)
          .to(
            node1Ref.current,
            { scale: 1.08, transformOrigin: "130px 95px", duration: 0.3, yoyo: true, repeat: 1, ease: "power2.out" },
            0.95
          );
      }

      // Transit 2: VALID -> DONE
      if (pulseRef.current && trailRef.current) {
        tl.set(trailRef.current, { attr: { x1: 130, x2: 130 }, opacity: 0.9 }, 1.55)
          .to(pulseRef.current, { attr: { cx: 208 }, duration: 0.52, ease: "power2.inOut" }, 1.55)
          .to(trailRef.current, { attr: { x2: 208 }, duration: 0.52, ease: "power2.inOut" }, 1.55)
          .to(trailRef.current, { attr: { x1: 208 }, opacity: 0, duration: 0.25 }, 2.02)
          .to(pulseRef.current, { opacity: 0, duration: 0.22 }, 2.08);
      }

      // Stage 3: DONE locks in cleanly
      if (ring1Ref.current) {
        tl.to(ring1Ref.current, { strokeOpacity: 0.22, duration: 0.3 }, 2.05);
      }
      if (ring2Ref.current && node2Ref.current) {
        tl.to(ring2Ref.current, { strokeOpacity: 1, duration: 0.28, ease: "power2.out" }, 2.05)
          .to(
            node2Ref.current,
            { scale: 1.07, transformOrigin: "208px 95px", duration: 0.32, yoyo: true, repeat: 1, ease: "power2.out" },
            2.05
          )
          .to(ring2Ref.current, { strokeOpacity: 0.16, duration: 0.45 }, 2.9);
      }

      tlRef.current = tl;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!tlRef.current) return;
    if (isVisible) {
      tlRef.current.play();
    } else {
      tlRef.current.pause();
    }
  }, [isVisible]);

  React.useEffect(() => {
    if (tlRef.current) {
      tlRef.current.timeScale(isHovered ? 1.45 : 1);
    }
  }, [isHovered]);

  const nodes = [
    { cx: 52, label: "IDLE", gRef: node0Ref, rRef: ring0Ref },
    { cx: 130, label: "VALID", gRef: node1Ref, rRef: ring1Ref },
    { cx: 208, label: "DONE", gRef: node2Ref, rRef: ring2Ref },
  ];

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 260 190"
      className="w-full max-w-[248px] h-auto overflow-visible select-none"
      aria-hidden="true"
    >
      <defs>
        {/* 3D Machined Dome Shading */}
        <radialGradient id="sm-dome-bg" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#525664" />
          <stop offset="48%" stopColor="#272A33" />
          <stop offset="100%" stopColor="#121318" />
        </radialGradient>
        <linearGradient id="sm-bevel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.52)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.14)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0.5)" />
        </linearGradient>
      </defs>

      {/* Base Horizontal Tension Rail */}
      <line
        x1="52"
        y1="95"
        x2="208"
        y2="95"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="1.2"
      />

      {/* Animated Vermilion Validation Beam (Behind Nodes) */}
      <line
        ref={trailRef}
        x1="52"
        y1="95"
        x2="52"
        y2="95"
        stroke="#E63216"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0"
      />

      {/* Glowing Signal Packet Traveling Behind State Spheres */}
      <circle ref={pulseRef} cx="52" cy="95" r="4.2" fill="#FF6B4A" opacity="0" />

      {/* 3 Machined 3D State Chambers (Foreground Layer) */}
      {nodes.map((node) => (
        <g key={node.label} ref={node.gRef}>
          {/* Soft 3D Drop Shadow */}
          <ellipse cx={node.cx} cy="128" rx="22" ry="5.5" fill="rgba(0,0,0,0.65)" />
          {/* Outer Machined Metallic Dome */}
          <circle
            cx={node.cx}
            cy="95"
            r="27"
            fill="url(#sm-dome-bg)"
            stroke="url(#sm-bevel)"
            strokeWidth="1.2"
          />
          {/* Inner Vermilion Active Lock Ring */}
          <circle
            ref={node.rRef}
            cx={node.cx}
            cy="95"
            r="24.5"
            fill="none"
            stroke="#E63216"
            strokeWidth="1.75"
            strokeOpacity="0.16"
          />
          {/* Crisp Center State Label */}
          <text
            x={node.cx}
            y="98.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="0.1em"
            className="font-mono"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

/**
 * 03 · EXECUTION — 3D Multi-Device Verification Trio (Desktop · MacBook · Mobile)
 * Three machined brushed-titanium & obsidian displays that activate, click, and
 * draw crisp Vermilion verification checkmarks one by one across every viewport.
 */
export function ProductionPortal3D({ isHovered, isVisible }: ArtifactProps) {
  const rootRef = React.useRef<SVGSVGElement | null>(null);
  const stageGroupRef = React.useRef<SVGGElement | null>(null);

  const desktopRef = React.useRef<SVGGElement | null>(null);
  const desktopRimRef = React.useRef<SVGRectElement | null>(null);
  const desktopCheckRef = React.useRef<SVGPathElement | null>(null);

  const laptopRef = React.useRef<SVGGElement | null>(null);
  const laptopRimRef = React.useRef<SVGRectElement | null>(null);
  const laptopCheckRef = React.useRef<SVGPathElement | null>(null);

  const mobileRef = React.useRef<SVGGElement | null>(null);
  const mobileRimRef = React.useRef<SVGRectElement | null>(null);
  const mobileCheckRef = React.useRef<SVGPathElement | null>(null);

  const tlRef = React.useRef<gsap.core.Timeline | null>(null);

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      const checks = [
        desktopCheckRef.current,
        laptopCheckRef.current,
        mobileCheckRef.current,
      ];
      const rims = [
        desktopRimRef.current,
        laptopRimRef.current,
        mobileRimRef.current,
      ];

      checks.forEach((el) => {
        if (!el) return;
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, opacity: 0 });
      });
      gsap.set(rims, { strokeOpacity: 0.14 });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.85 });

      const addDeviceStep = (
        group: SVGGElement | null,
        rim: SVGRectElement | null,
        check: SVGPathElement | null,
        origin: string,
        at: number
      ) => {
        if (group) {
          tl.to(
            group,
            {
              scale: 0.96,
              transformOrigin: origin,
              duration: 0.1,
              ease: "power2.in",
            },
            at
          ).to(
            group,
            {
              scale: 1.03,
              transformOrigin: origin,
              duration: 0.18,
              ease: "back.out(2.2)",
            },
            at + 0.1
          ).to(
            group,
            {
              scale: 1,
              transformOrigin: origin,
              duration: 0.22,
              ease: "power2.out",
            },
            at + 0.28
          );
        }

        if (rim) {
          tl.to(rim, { strokeOpacity: 1, duration: 0.24, ease: "power2.out" }, at + 0.08);
        }

        if (check) {
          const len = check.getTotalLength();
          tl.fromTo(
            check,
            { strokeDashoffset: len, opacity: 1 },
            { strokeDashoffset: 0, duration: 0.36, ease: "power3.out" },
            at + 0.16
          );
        }
      };

      // Sequenced 1-by-1 verification: Desktop -> MacBook -> Mobile
      addDeviceStep(desktopRef.current, desktopRimRef.current, desktopCheckRef.current, "118px 76px", 0.05);
      addDeviceStep(laptopRef.current, laptopRimRef.current, laptopCheckRef.current, "178px 118px", 0.85);
      addDeviceStep(mobileRef.current, mobileRimRef.current, mobileCheckRef.current, "46px 124px", 1.65);

      // Hold all 3 verified together, then cleanly reset
      tl.to(rims, { strokeOpacity: 0.14, duration: 0.35, ease: "power2.inOut" }, 3.1);
      checks.forEach((el) => {
        if (!el) return;
        tl.to(el, { opacity: 0, duration: 0.3, ease: "power2.inOut" }, 3.1);
      });

      tlRef.current = tl;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  React.useEffect(() => {
    if (!tlRef.current) return;
    if (isVisible) {
      tlRef.current.play();
    } else {
      tlRef.current.pause();
    }
  }, [isVisible]);

  React.useEffect(() => {
    if (stageGroupRef.current) {
      gsap.to(stageGroupRef.current, {
        y: isHovered ? -4 : 0,
        duration: 0.4,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
    if (tlRef.current) {
      tlRef.current.timeScale(isHovered ? 1.35 : 1);
    }
  }, [isHovered]);

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 260 190"
      className="w-full max-w-[252px] h-auto overflow-visible select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dev-frame-metal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#666C7E" />
          <stop offset="48%" stopColor="#2F333F" />
          <stop offset="100%" stopColor="#14161D" />
        </linearGradient>
        <linearGradient id="dev-stand-metal" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8A92A6" />
          <stop offset="100%" stopColor="#2B2F3A" />
        </linearGradient>
        <linearGradient id="dev-screen-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#08090C" />
          <stop offset="100%" stopColor="#160B09" />
        </linearGradient>
      </defs>

      <g ref={stageGroupRef}>
        {/* Ground Cast Shadow beneath All 3 Devices */}
        <ellipse cx="130" cy="160" rx="102" ry="9" fill="rgba(0,0,0,0.72)" />

        {/* === 1. DESKTOP STUDIO DISPLAY (Rear Center-Left) === */}
        <g ref={desktopRef}>
          {/* Machined Aluminum Stand & Foot */}
          <path d="M 108 118 L 128 118 L 132 143 L 104 143 Z" fill="url(#dev-stand-metal)" />
          <rect x="88" y="142" width="60" height="4.5" rx="1" fill="#464C5C" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" />

          {/* Outer Beveled Display Chassis */}
          <rect
            x="48"
            y="34"
            width="140"
            height="86"
            rx="3"
            fill="url(#dev-frame-metal)"
            stroke="rgba(255,255,255,0.36)"
            strokeWidth="1.1"
          />
          {/* Deep Obsidian Screen Panel */}
          <rect x="54" y="40" width="128" height="72" rx="1.5" fill="url(#dev-screen-bg)" />
          {/* Active Vermilion Screen Lock Border */}
          <rect
            ref={desktopRimRef}
            x="55"
            y="41"
            width="126"
            height="70"
            rx="1"
            fill="none"
            stroke="#E63216"
            strokeWidth="1.8"
          />
          {/* Desktop Verification Checkmark */}
          <path
            ref={desktopCheckRef}
            d="M 103 77 L 113 87 L 134 64"
            fill="none"
            stroke="#FF5638"
            strokeWidth="3.2"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </g>

        {/* === 2. MACBOOK LAPTOP (Front-Right) === */}
        <g ref={laptopRef}>
          {/* Clamshell Display Lid */}
          <rect
            x="130"
            y="84"
            width="96"
            height="62"
            rx="2.5"
            fill="url(#dev-frame-metal)"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.05"
          />
          {/* Laptop Screen Panel */}
          <rect x="135" y="89" width="86" height="52" rx="1" fill="url(#dev-screen-bg)" />
          {/* Active Vermilion Screen Lock Border */}
          <rect
            ref={laptopRimRef}
            x="136"
            y="90"
            width="84"
            height="50"
            rx="0.8"
            fill="none"
            stroke="#E63216"
            strokeWidth="1.7"
          />
          {/* Tapered Brushed Aluminum Base Deck */}
          <polygon
            points="120,146 236,146 232,152 124,152"
            fill="url(#dev-stand-metal)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="0.7"
          />
          <rect x="169" y="146" width="18" height="2" fill="#181A22" />
          {/* MacBook Verification Checkmark */}
          <path
            ref={laptopCheckRef}
            d="M 167 116 L 174.5 123.5 L 190 106"
            fill="none"
            stroke="#FF5638"
            strokeWidth="2.9"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </g>

        {/* === 3. MOBILE PHONE (Front-Left) === */}
        <g ref={mobileRef}>
          {/* Machined Titanium Smartphone Frame */}
          <rect
            x="24"
            y="88"
            width="44"
            height="66"
            rx="5"
            fill="url(#dev-frame-metal)"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="1.1"
          />
          {/* Mobile OLED Screen */}
          <rect x="28" y="93" width="36" height="56" rx="2.5" fill="url(#dev-screen-bg)" />
          {/* Subtle Top Speaker Notch */}
          <rect x="40" y="95.5" width="12" height="2.2" rx="1" fill="#2A2E39" />
          {/* Active Vermilion Screen Lock Border */}
          <rect
            ref={mobileRimRef}
            x="29"
            y="94"
            width="34"
            height="54"
            rx="2"
            fill="none"
            stroke="#E63216"
            strokeWidth="1.6"
          />
          {/* Mobile Verification Checkmark */}
          <path
            ref={mobileCheckRef}
            d="M 38.5 121.5 L 44 127 L 54.5 114.5"
            fill="none"
            stroke="#FF5638"
            strokeWidth="2.7"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </g>
      </g>
    </svg>
  );
}
