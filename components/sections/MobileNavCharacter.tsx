"use client";

import * as React from "react";
import gsap from "gsap";

/**
 * Playful mobile-only (sm:hidden) minimalist architectural character that drops
 * down on a thin obsidian cord from the navbar 2 seconds after page load,
 * waves its hand, and greets visitors with a crisp "HI!" tag.
 */
export function MobileNavCharacter() {
  const wrapRef = React.useRef<HTMLButtonElement | null>(null);
  const pendulumRef = React.useRef<HTMLDivElement | null>(null);
  const armRef = React.useRef<SVGGElement | null>(null);
  const bubbleRef = React.useRef<HTMLDivElement | null>(null);
  const eyeLeftRef = React.useRef<SVGRectElement | null>(null);
  const eyeRightRef = React.useRef<SVGRectElement | null>(null);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const pendulum = pendulumRef.current;
    const arm = armRef.current;
    const bubble = bubbleRef.current;
    if (!wrap || !pendulum) return;

    const ctx = gsap.context(() => {
      // Initial hidden tucked-up state inside the navbar (Tailwind v4-safe via gsap.set)
      gsap.set(wrap, { y: -96, opacity: 0 });
      gsap.set(pendulum, { rotation: -6, transformOrigin: "top center" });
      if (bubble) {
        gsap.set(bubble, { scale: 0.7, opacity: 0, x: -6, transformOrigin: "left center" });
      }
      if (arm) {
        gsap.set(arm, { rotation: 0, transformOrigin: "26px 26px" });
      }

      // 2-second delayed elastic drop from the navbar
      const tl = gsap.timeline({ delay: 2 });

      tl.to(wrap, {
        y: 0,
        opacity: 1,
        duration: 1.05,
        ease: "elastic.out(1, 0.58)",
      });

      // Gentle pendulum settle after drop
      tl.to(
        pendulum,
        {
          rotation: 4,
          duration: 0.45,
          ease: "sine.inOut",
        },
        0.15
      )
        .to(pendulum, {
          rotation: -2.2,
          duration: 0.55,
          ease: "sine.inOut",
        })
        .to(pendulum, {
          rotation: 0,
          duration: 0.6,
          ease: "sine.out",
        });

      // Pop in crisp "HI!" speech tag
      if (bubble) {
        tl.to(
          bubble,
          {
            scale: 1,
            opacity: 1,
            x: 0,
            duration: 0.38,
            ease: "back.out(2)",
          },
          0.55
        );
      }

      // Friendly waving hand cycle
      if (arm) {
        tl.to(
          arm,
          {
            rotation: -36,
            duration: 0.18,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 5,
          },
          0.7
        );
      }

      // Subtle continuous pendulum sway + occasional friendly wave & blink
      tl.add(() => {
        gsap.to(pendulum, {
          rotation: 2.2,
          duration: 2.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        if (arm) {
          gsap.to(arm, {
            rotation: -32,
            duration: 0.18,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 3,
            repeatDelay: 4.2,
            delay: 2.5,
          });
        }

        const eyes = [eyeLeftRef.current, eyeRightRef.current].filter(Boolean);
        if (eyes.length > 0) {
          gsap.to(eyes, {
            scaleY: 0.12,
            transformOrigin: "center center",
            duration: 0.08,
            yoyo: true,
            repeat: 1,
            repeatDelay: 3.6,
            delay: 1.8,
          });
        }
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const handleTap = () => {
    if (!wrapRef.current || !armRef.current) return;
    gsap.fromTo(
      wrapRef.current,
      { y: 6 },
      { y: 0, duration: 0.65, ease: "elastic.out(1.1, 0.45)", overwrite: "auto" }
    );
    gsap.fromTo(
      armRef.current,
      { rotation: 0 },
      {
        rotation: -40,
        duration: 0.14,
        ease: "sine.inOut",
        yoyo: true,
        repeat: 5,
        overwrite: "auto",
      }
    );
  };

  return (
    <button
      ref={wrapRef}
      type="button"
      onClick={handleTap}
      aria-label="Say hi to Hamza's hanging mascot"
      className="sm:hidden absolute top-14 left-5 z-20 flex items-start gap-1.5 bg-transparent border-0 p-0 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-[#FFFFFF] select-none"
    >
      {/* Hanging Cord + Tiny Minimalist Character */}
      <div ref={pendulumRef} className="flex flex-col items-center">
        {/* Crisp 1.5px Black Hanging Cord Attached to Navbar Bottom */}
        <span
          aria-hidden="true"
          className="block w-[1.5px] h-6 bg-[#0A0A0B]"
        />

        {/* Tiny Monochrome Geometric Character SVG */}
        <svg
          width="38"
          height="42"
          viewBox="0 0 38 42"
          fill="none"
          aria-hidden="true"
          className="-mt-[2px] overflow-visible"
        >
          {/* Cord knot */}
          <rect x="17" y="0" width="4" height="3" fill="#0A0A0B" />

          {/* Tiny Antenna / Hair Tuft */}
          <rect x="18" y="2" width="2" height="4" fill="#0A0A0B" />

          {/* Crisp Rounded-Square Minimal Head */}
          <rect x="7" y="6" width="24" height="17" rx="3" fill="#0A0A0B" />

          {/* Expressive Crisp White Eyes */}
          <rect
            ref={eyeLeftRef}
            x="13"
            y="12"
            width="3.2"
            height="4"
            rx="1"
            fill="#FFFFFF"
          />
          <rect
            ref={eyeRightRef}
            x="21.8"
            y="12"
            width="3.2"
            height="4"
            rx="1"
            fill="#FFFFFF"
          />

          {/* Tiny Friendly Smile */}
          <path
            d="M16.5 18.5C17.6 19.7 20.4 19.7 21.5 18.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Compact Suit Torso */}
          <rect x="11" y="24" width="16" height="11" rx="2" fill="#0A0A0B" />
          {/* Tiny White Collar + Vermilion Tie Accent */}
          <polygon points="16.5,24 19,27.5 21.5,24" fill="#FFFFFF" />
          <rect x="18.4" y="27.2" width="1.2" height="5" fill="#E63216" />

          {/* Left Resting Arm */}
          <rect x="7.5" y="25" width="3" height="8" rx="1.5" fill="#0A0A0B" />

          {/* Right Waving Arm (Animated Pivot) */}
          <g ref={armRef}>
            <rect
              x="27.5"
              y="24.5"
              width="3.2"
              height="8.5"
              rx="1.6"
              transform="rotate(-24 27.5 24.5)"
              fill="#0A0A0B"
            />
            <circle cx="31.8" cy="23.2" r="2.2" fill="#0A0A0B" />
          </g>

          {/* Tiny Dangling Feet */}
          <rect x="13" y="35.5" width="4" height="5" rx="1.5" fill="#0A0A0B" />
          <rect x="21" y="35.5" width="4" height="5" rx="1.5" fill="#0A0A0B" />
        </svg>
      </div>

      {/* Sharp 0px Speech Tag Saying "HI!" */}
      <div
        ref={bubbleRef}
        className="mt-7 relative bg-[#0A0A0B] text-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] border border-[rgba(244,243,239,0.22)] rounded-none"
      >
        HI!
        {/* Tiny left speech pointer triangle */}
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-[4px] -translate-y-1/2 w-0 h-0 border-y-[3.5px] border-y-transparent border-r-[4px] border-r-[#0A0A0B]"
        />
      </div>
    </button>
  );
}
