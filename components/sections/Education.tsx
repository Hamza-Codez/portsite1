"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Container } from "@/components/Container";
import { education, coursework, journey } from "@/lib/profile";
import { canHoverPointer } from "@/lib/useMediaQuery";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Education() {
  const [hoveredCourse, setHoveredCourse] = React.useState<number | null>(null);
  const [hoveredRow, setHoveredRow] = React.useState<number | null>(null);
  const courseInteractedRef = React.useRef(false);
  const rowInteractedRef = React.useRef(false);

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const courseGridRef = React.useRef<HTMLDivElement | null>(null);
  const courseSeamRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const courseFumeRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const courseInnerRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  const chronoListRef = React.useRef<HTMLDivElement | null>(null);
  const chronoRowRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const chronoBarRefs = React.useRef<(HTMLSpanElement | null)[]>([]);

  // Initialize GPU transforms & ScrollTrigger staggered reveals (Tailwind v4-safe)
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      coursework.forEach((_, idx) => {
        const seamEl = courseSeamRefs.current[idx];
        const fumeEl = courseFumeRefs.current[idx];
        const innerEl = courseInnerRefs.current[idx];

        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.42,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
        if (innerEl) {
          gsap.set(innerEl, { y: 0, opacity: 1 });
        }
      });

      journey.forEach((_, idx) => {
        const barEl = chronoBarRefs.current[idx];
        if (barEl) {
          gsap.set(barEl, { scaleY: 0, transformOrigin: "top center" });
        }
      });

      const validCourses = courseInnerRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );
      if (courseGridRef.current && validCourses.length > 0) {
        gsap.fromTo(
          validCourses,
          { y: 16, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.045,
            ease: "power3.out",
            scrollTrigger: {
              trigger: courseGridRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }

      const validRows = chronoRowRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );
      if (chronoListRef.current && validRows.length > 0) {
        gsap.fromTo(
          validRows,
          { y: 18, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: chronoListRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Coursework 3x3 hover spotlight
  React.useEffect(() => {
    if (!courseInteractedRef.current) return;

    coursework.forEach((_, idx) => {
      const isHovered = hoveredCourse === idx;
      const seamEl = courseSeamRefs.current[idx];
      const fumeEl = courseFumeRefs.current[idx];
      const innerEl = courseInnerRefs.current[idx];

      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: 0.36,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : 0.42,
          scale: isHovered ? 1.03 : 0.94,
          duration: 0.42,
          ease: "sine.out",
          overwrite: "auto",
        });
      }
      if (innerEl) {
        gsap.to(innerEl, {
          y: isHovered ? -2 : 0,
          duration: 0.32,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredCourse]);

  // Chronology row hover left Vermilion datum bar
  React.useEffect(() => {
    if (!rowInteractedRef.current) return;

    journey.forEach((_, idx) => {
      const barEl = chronoBarRefs.current[idx];
      if (!barEl) return;
      gsap.to(barEl, {
        scaleY: hoveredRow === idx ? 1 : 0,
        duration: 0.35,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  }, [hoveredRow]);

  return (
    <div ref={rootRef} id="education" className="w-full scroll-mt-20">
      {/* SECTION A: ACADEMIC DEGREE & 9 COURSEWORK DISCIPLINES */}
      <section className="w-full bg-[#0A0A0B] text-[#F4F3EF] py-16 sm:py-24 border-b border-[rgba(244,243,239,0.14)] rounded-none">
        <Container className="max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] mb-2">
                02 · ACADEMIC FOUNDATION
              </span>
              <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[clamp(2.25rem,5vw,4.5rem)] text-[#F4F3EF]">
                Computer Science &amp; Core Disciplines.
              </h2>
            </div>

            <p className="font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[38ch]">
              Theoretical foundations in computational complexity, algorithms,
              operating systems, and relational database architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 border-t border-b border-[rgba(244,243,239,0.14)] divide-y lg:divide-y-0 lg:divide-x divide-[rgba(244,243,239,0.14)]">
            {/* Degree Specification Column */}
            <div className="lg:col-span-5 py-8 lg:pr-8 flex flex-col justify-between gap-8">
              <div>
                <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] mb-2">
                  DEGREE CANDIDACY
                </span>
                <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-2xl sm:text-3xl text-[#F4F3EF]">
                  B.S. Computer Science
                </h3>
                <p className="mt-3 font-sans text-sm sm:text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[38ch]">
                  {education[0].description}
                </p>
              </div>

              <div className="pt-6 border-t border-[rgba(244,243,239,0.14)] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-sans text-sm font-semibold text-[#F4F3EF]">
                    {education[0].institution}
                  </p>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] mt-1">
                    {education[0].period}
                  </p>
                </div>

                <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#E63216]">
                  CGPA {education[0].grade}
                </span>
              </div>
            </div>

            {/* 3x3 1px Bordered Coursework Grid with GSAP Stagger & Hover Spotlight */}
            <div className="lg:col-span-7 py-8 lg:pl-8">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                  CORE CS CURRICULUM
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                  {coursework.length} DISCIPLINES
                </span>
              </div>

              <div
                ref={courseGridRef}
                onMouseLeave={() => {
                  if (!canHoverPointer()) return;
                  courseInteractedRef.current = true;
                  setHoveredCourse(null);
                }}
                className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-[rgba(244,243,239,0.14)]"
              >
                {coursework.map((course, idx) => (
                  <div
                    key={course}
                    onMouseEnter={() => {
                      if (!canHoverPointer()) return;
                      courseInteractedRef.current = true;
                      setHoveredCourse(idx);
                    }}
                    className="relative p-4 border-r border-b border-[rgba(244,243,239,0.14)] bg-[#121316] overflow-hidden"
                  >
                    {/* Top 2px Vermilion Scan-Rule */}
                    <span
                      ref={(el) => {
                        courseSeamRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[#E63216] z-20"
                    />

                    {/* Grounded Bottom-Right Vermilion Corner Fume */}
                    <div
                      ref={(el) => {
                        courseFumeRefs.current[idx] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 select-none z-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 120px 60px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
                      }}
                    />

                    <div
                      ref={(el) => {
                        courseInnerRefs.current[idx] = el;
                      }}
                      className="relative z-10"
                    >
                      <span className="block font-mono text-[11px] font-medium text-[#E63216] mb-1">
                        0{idx + 1}
                      </span>
                      <span className="block font-mono text-xs font-medium text-[#FFFFFF]">
                        {course}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* SECTION B: FORMATIVE CHRONOLOGY TABLE (REFERENCE 3 AXIS) */}
      <section className="w-full bg-[#121316] text-[#F4F3EF] py-16 sm:py-24 border-b border-[rgba(244,243,239,0.14)] rounded-none">
        <Container className="max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="hidden lg:block lg:col-span-2 lg:pt-2">
              <span className="vertical-axis-label inline-block font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FFFFFF] select-none">
                CHRONOLOGY · 2017—2026
              </span>
            </div>

            <div className="lg:col-span-10">
              <div className="pb-8 sm:pb-10">
                <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] mb-2">
                  FORMATIVE MILESTONES
                </span>
                <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.96] text-[clamp(2rem,4.5vw,3.75rem)] text-[#F4F3EF]">
                  2017 — 2026 Trajectory.
                </h2>
              </div>

              <div
                ref={chronoListRef}
                onMouseLeave={() => {
                  if (!canHoverPointer()) return;
                  rowInteractedRef.current = true;
                  setHoveredRow(null);
                }}
                className="border-t border-[rgba(244,243,239,0.14)]"
              >
                {journey.map((step, i) => (
                  <div
                    key={step.period}
                    ref={(el) => {
                      chronoRowRefs.current[i] = el;
                    }}
                    onMouseEnter={() => {
                      if (!canHoverPointer()) return;
                      rowInteractedRef.current = true;
                      setHoveredRow(i);
                    }}
                    className="relative border-b border-[rgba(244,243,239,0.14)] py-6 pl-4 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                  >
                    {/* Left 2px Vermilion Hover Datum Bar */}
                    <span
                      ref={(el) => {
                        chronoBarRefs.current[i] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#E63216]"
                    />

                    <div className="md:col-span-3">
                      <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                        0{i + 1} · {step.period}
                      </span>
                      <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#FFFFFF] mt-1">
                        {step.place}
                      </span>
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] text-xl text-[#FFFFFF]">
                        {step.title}
                      </h3>
                    </div>

                    <div className="md:col-span-5">
                      <p className="font-sans text-sm sm:text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[42ch]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
