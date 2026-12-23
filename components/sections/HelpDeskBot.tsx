"use client";

import * as React from "react";

export type ConciergeMood =
  | "wave"
  | "look-form"
  | "nod"
  | "alert"
  | "salute"
  | "watch"
  | "idle";

export type BotZone = "hidden" | "home" | "form";

export interface ConciergeState {
  isPresent: boolean;
  zone: BotZone;
  message: string;
  mood: ConciergeMood;
  nonce: number;
  speaker: "bell" | "bot";
}

interface HelpDeskBotProps {
  concierge: ConciergeState;
  ringCount: number;
  isSectionVisible: boolean;
  onRingBell: () => void;
  variant?: "desktop" | "mobile";
}

/**
 * Pure Web Audio API realistic metallic hotel service bell ("DING!").
 * Zero external audio assets, zero latency, triggered strictly on bell click.
 */
export function playServiceBellSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(0.18, now + 0.005);
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.45);
    masterGain.connect(ctx.destination);

    const partials: Array<{ freq: number; gain: number; decay: number }> = [
      { freq: 1975.5, gain: 1.0, decay: 1.4 },
      { freq: 3968.0, gain: 0.42, decay: 0.85 },
      { freq: 5935.0, gain: 0.22, decay: 0.45 },
      { freq: 8120.0, gain: 0.09, decay: 0.12 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(p.gain, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(gain);
      gain.connect(masterGain);

      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => { });
    }, 1700);
  } catch {
    // Gracefully ignore if browser audio context is restricted
  }
}

interface RigPose {
  x: number;
  facing: number;
  lThigh: number;
  lKnee: number;
  rThigh: number;
  rKnee: number;
  lArm: number;
  lForearm: number;
  rArm: number;
  rForearm: number;
  torsoX: number;
  torsoY: number;
  torsoLean: number;
  headTilt: number;
  eyeX: number;
  eyeY: number;
  /** Upper eyelid droop (0 = wide open, 3.2 = focused squint, 5.5 = closed blink) */
  topLidL: number;
  topLidR: number;
  /** Lower eyelid lift (0 = neutral, 2.4 = warm human smile squint) */
  botLid: number;
  shadowScale: number;
}

const DEFAULT_POSE: RigPose = {
  x: -52,
  facing: 1,
  lThigh: 0,
  lKnee: 0,
  rThigh: 0,
  rKnee: 0,
  lArm: 5,
  lForearm: -12,
  rArm: -5,
  rForearm: -10,
  torsoX: 0,
  torsoY: 0,
  torsoLean: 0,
  headTilt: 0,
  eyeX: 1.5,
  eyeY: 0,
  topLidL: 0.5,
  topLidR: 0.5,
  botLid: 0,
  shadowScale: 1,
};

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

const PLATFORM_Y = 148;
const X_OFFSCREEN = -52;
const X_HOME = 128;
const X_FORM_PEEK = 248;
const X_BELL = 382;
const STRIDE_CYCLE_PX = 42;
const WALK_SPEED_PX_SEC = 118;

// Mobile Architectural Help Desk + Right-Side Glass Elevator Shaft (x=384, Top Floor y=112 -> Form Floor y=304)
const MOB_DECK_Y = 112;
const MOB_HOME_X = 118;
const MOB_BELL_X = 314;
const MOB_LIFT_X = 384;
const MOB_LIFT_BOTTOM_Y = 304;
const MOB_LIFT_SPEED_PX_SEC = 185;

export function HelpDeskBot({
  concierge,
  ringCount,
  isSectionVisible,
  onRingBell,
  variant = "desktop",
}: HelpDeskBotProps) {
  const uid = React.useId().replace(/:/g, "");
  const isMobile = variant === "mobile";

  const [ringKey, setRingKey] = React.useState(0);
  const [isDepressed, setIsDepressed] = React.useState(false);
  const balloonAnchorPct = React.useMemo(() => {
    if (concierge.speaker === "bell") {
      return isMobile ? (MOB_BELL_X / 420) * 100 : (X_BELL / 460) * 100;
    }
    const nextX = isMobile
      ? concierge.zone === "hidden"
        ? -48
        : concierge.zone === "form"
          ? MOB_LIFT_X
          : MOB_HOME_X
      : concierge.zone === "hidden"
        ? X_OFFSCREEN
        : concierge.zone === "form"
          ? X_FORM_PEEK
          : X_HOME;
    return isMobile ? (nextX / 420) * 100 : (nextX / 460) * 100;
  }, [concierge.speaker, concierge.zone, isMobile]);

  // Native SVG kinematic refs
  const botCarrierRef = React.useRef<SVGGElement | null>(null);
  const botFacingRef = React.useRef<SVGGElement | null>(null);
  const botTorsoRef = React.useRef<SVGGElement | null>(null);
  const botHeadRef = React.useRef<SVGGElement | null>(null);
  const botEyesRef = React.useRef<SVGGElement | null>(null);
  const topLidLRef = React.useRef<SVGRectElement | null>(null);
  const topLidRRef = React.useRef<SVGRectElement | null>(null);
  const botLidRef = React.useRef<SVGRectElement | null>(null);
  const leftThighRef = React.useRef<SVGGElement | null>(null);
  const leftShinRef = React.useRef<SVGGElement | null>(null);
  const rightThighRef = React.useRef<SVGGElement | null>(null);
  const rightShinRef = React.useRef<SVGGElement | null>(null);
  const leftArmRef = React.useRef<SVGGElement | null>(null);
  const leftForearmRef = React.useRef<SVGGElement | null>(null);
  const rightArmRef = React.useRef<SVGGElement | null>(null);
  const rightForearmRef = React.useRef<SVGGElement | null>(null);
  const botShadowRef = React.useRef<SVGEllipseElement | null>(null);

  // Mobile Glass Lift Refs (cabin back + foreground glass doors + twin cables + cogwheel + lighting)
  const liftBackRef = React.useRef<SVGGElement | null>(null);
  const liftFrontRef = React.useRef<SVGGElement | null>(null);
  const liftCableLeftRef = React.useRef<SVGLineElement | null>(null);
  const liftCableRightRef = React.useRef<SVGLineElement | null>(null);
  const liftCogRef = React.useRef<SVGGElement | null>(null);
  const liftCounterweightRef = React.useRef<SVGRectElement | null>(null);
  const liftBulbGlowRef = React.useRef<SVGGElement | null>(null);
  const liftBlinkerRef = React.useRef<SVGCircleElement | null>(null);
  const liftLeftDoorRef = React.useRef<SVGRectElement | null>(null);
  const liftRightDoorRef = React.useRef<SVGRectElement | null>(null);

  // Live continuous animation state (zero per-frame React re-renders, silky lerp blending)
  const rigRef = React.useRef<RigPose>({ ...DEFAULT_POSE });
  const targetXRef = React.useRef<number>(X_OFFSCREEN);
  const targetZoneRef = React.useRef<BotZone>("hidden");
  const liftYRef = React.useRef<number>(MOB_DECK_Y);
  const liftMovingRef = React.useRef<boolean>(false);
  const doorOpenRef = React.useRef<number>(1); // 1 = open, 0 = closed
  const walkDistAccumRef = React.useRef<number>(0);
  const moodRef = React.useRef<ConciergeMood>("idle");
  const moodStartMsRef = React.useRef<number>(0);
  const isPresentRef = React.useRef<boolean>(false);
  const idleCycleStartMsRef = React.useRef<number>(0);
  const nextBlinkMsRef = React.useRef<number>(0);

  // Sync incoming concierge props into live animation refs
  React.useEffect(() => {
    isPresentRef.current = concierge.isPresent;
    targetZoneRef.current = concierge.zone;
    const nextX = isMobile
      ? concierge.zone === "hidden"
        ? -48
        : concierge.zone === "form"
          ? MOB_LIFT_X
          : MOB_HOME_X
      : concierge.zone === "hidden"
        ? X_OFFSCREEN
        : concierge.zone === "form"
          ? X_FORM_PEEK
          : X_HOME;

    targetXRef.current = nextX;
    moodRef.current = concierge.mood;
    moodStartMsRef.current = performance.now();
  }, [concierge, isMobile]);

  // Apply rig pose + mobile glass lift cabin/doors directly to native SVG attributes
  const commitRigToDOM = React.useCallback(
    (r: RigPose) => {
      if (botCarrierRef.current) {
        if (isMobile) {
          // Bot's Y tracks the lift cabin floor when inside the shaft, or top deck when walking on deck
          const botY = r.x >= MOB_LIFT_X - 8 ? liftYRef.current : MOB_DECK_Y;
          botCarrierRef.current.setAttribute(
            "transform",
            `translate(${r.x.toFixed(2)}, ${botY.toFixed(2)}) scale(0.95)`
          );
        } else {
          botCarrierRef.current.setAttribute(
            "transform",
            `translate(${r.x.toFixed(2)}, ${PLATFORM_Y}) scale(1.24)`
          );
        }
      }
      if (isMobile) {
        const ly = liftYRef.current;
        const doorW = 24 * (1 - doorOpenRef.current); // 24px closed -> 0px open
        const cogAngle = (ly - MOB_DECK_Y) * 2.4;
        // Counterweight travels opposite to cabin along right rear rail
        const cwY = 260 - (ly - MOB_DECK_Y) * 0.85;
        const moving = liftMovingRef.current;

        if (liftBackRef.current) {
          liftBackRef.current.setAttribute("transform", `translate(${MOB_LIFT_X}, ${ly.toFixed(2)})`);
        }
        if (liftFrontRef.current) {
          liftFrontRef.current.setAttribute("transform", `translate(${MOB_LIFT_X}, ${ly.toFixed(2)})`);
        }
        if (liftCableLeftRef.current) {
          liftCableLeftRef.current.setAttribute("y2", (ly - 106).toFixed(2));
        }
        if (liftCableRightRef.current) {
          liftCableRightRef.current.setAttribute("y2", (ly - 106).toFixed(2));
        }
        if (liftCogRef.current) {
          liftCogRef.current.setAttribute("transform", `rotate(${cogAngle.toFixed(2)})`);
        }
        if (liftCounterweightRef.current) {
          liftCounterweightRef.current.setAttribute("y", cwY.toFixed(2));
        }
        if (liftBulbGlowRef.current) {
          liftBulbGlowRef.current.setAttribute("opacity", moving ? "0.95" : "0.26");
        }
        if (liftBlinkerRef.current) {
          const blinkOn = moving && Math.sin(performance.now() * 0.016) > 0;
          liftBlinkerRef.current.setAttribute("fill", blinkOn ? "#FF4A2B" : "#5C140A");
          liftBlinkerRef.current.setAttribute("fill-opacity", blinkOn ? "1" : "0.75");
        }
        if (liftLeftDoorRef.current) {
          liftLeftDoorRef.current.setAttribute("width", Math.max(0, doorW).toFixed(2));
        }
        if (liftRightDoorRef.current) {
          const rw = Math.max(0, doorW);
          liftRightDoorRef.current.setAttribute("x", (24 - rw).toFixed(2));
          liftRightDoorRef.current.setAttribute("width", rw.toFixed(2));
        }
      }
      if (botFacingRef.current) {
        const safeFacing =
          Math.abs(r.facing) < 0.08 ? (r.facing >= 0 ? 0.08 : -0.08) : r.facing;
        botFacingRef.current.setAttribute(
          "transform",
          `scale(${safeFacing.toFixed(3)}, 1)`
        );
      }
      if (leftThighRef.current) {
        leftThighRef.current.setAttribute("transform", `rotate(${r.lThigh.toFixed(2)})`);
      }
      if (leftShinRef.current) {
        leftShinRef.current.setAttribute("transform", `rotate(${r.lKnee.toFixed(2)})`);
      }
      if (rightThighRef.current) {
        rightThighRef.current.setAttribute("transform", `rotate(${r.rThigh.toFixed(2)})`);
      }
      if (rightShinRef.current) {
        rightShinRef.current.setAttribute("transform", `rotate(${r.rKnee.toFixed(2)})`);
      }
      if (leftArmRef.current) {
        leftArmRef.current.setAttribute("transform", `rotate(${r.lArm.toFixed(2)})`);
      }
      if (leftForearmRef.current) {
        leftForearmRef.current.setAttribute("transform", `rotate(${r.lForearm.toFixed(2)})`);
      }
      if (rightArmRef.current) {
        rightArmRef.current.setAttribute("transform", `rotate(${r.rArm.toFixed(2)})`);
      }
      if (rightForearmRef.current) {
        rightForearmRef.current.setAttribute("transform", `rotate(${r.rForearm.toFixed(2)})`);
      }
      if (botTorsoRef.current) {
        botTorsoRef.current.setAttribute(
          "transform",
          `translate(${r.torsoX.toFixed(2)}, ${r.torsoY.toFixed(2)}) rotate(${r.torsoLean.toFixed(2)}, 0, -34)`
        );
      }
      if (botHeadRef.current) {
        botHeadRef.current.setAttribute(
          "transform",
          `rotate(${r.headTilt.toFixed(2)}, 0, -64)`
        );
      }
      if (botEyesRef.current) {
        botEyesRef.current.setAttribute(
          "transform",
          `translate(${r.eyeX.toFixed(2)}, ${r.eyeY.toFixed(2)})`
        );
      }
      if (topLidLRef.current) {
        topLidLRef.current.setAttribute("height", Math.max(0, r.topLidL).toFixed(2));
      }
      if (topLidRRef.current) {
        topLidRRef.current.setAttribute("height", Math.max(0, r.topLidR).toFixed(2));
      }
      if (botLidRef.current) {
        const h = Math.max(0, r.botLid);
        botLidRef.current.setAttribute("y", (-71 - h).toFixed(2));
        botLidRef.current.setAttribute("height", h.toFixed(2));
      }
      if (botShadowRef.current) {
        botShadowRef.current.setAttribute(
          "transform",
          `scale(${r.shadowScale.toFixed(3)}, 1)`
        );
      }
    }, [isMobile]);

  // Single unified 60fps Human-Acting & Walking Loop (0% CPU when off-screen or before 3rd bell ring)
  React.useEffect(() => {
    if (!concierge.isPresent) {
      rigRef.current.x = X_OFFSCREEN;
    }
    commitRigToDOM(rigRef.current);
    if (!isSectionVisible || !concierge.isPresent) return;

    let rafId = 0;
    let lastNow = performance.now();
    idleCycleStartMsRef.current = lastNow;
    nextBlinkMsRef.current = lastNow + 2400;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      const r = rigRef.current;
      const present = isPresentRef.current;

      if (!present) {
        r.x = X_OFFSCREEN;
        commitRigToDOM(r);
        rafId = requestAnimationFrame(tick);
        return;
      }

      const targetX = targetXRef.current;
      const zone = targetZoneRef.current;

      // Mobile Glass Lift Choreography: Enter Lift -> Doors Close -> Smooth Ride Down -> Doors Open Beside Form
      let effectiveTargetX = targetX;
      let isRidingLift = false;
      liftMovingRef.current = false;

      if (isMobile) {
        const doorSpeed = dt * 3.8; // ~0.26s smooth door glide
        if (zone === "form") {
          if (r.x < MOB_LIFT_X - 2) {
            doorOpenRef.current = Math.min(1, doorOpenRef.current + doorSpeed);
            effectiveTargetX = MOB_LIFT_X;
          } else if (liftYRef.current < MOB_LIFT_BOTTOM_Y - 1.5) {
            effectiveTargetX = MOB_LIFT_X;
            isRidingLift = true;
            doorOpenRef.current = Math.max(0, doorOpenRef.current - doorSpeed);
            if (doorOpenRef.current < 0.08) {
              liftMovingRef.current = true;
              const remY = MOB_LIFT_BOTTOM_Y - liftYRef.current;
              const easeFactor = Math.min(1, Math.max(0.25, remY / 45));
              liftYRef.current = Math.min(
                MOB_LIFT_BOTTOM_Y,
                liftYRef.current + MOB_LIFT_SPEED_PX_SEC * easeFactor * dt
              );
            }
          } else {
            liftYRef.current = MOB_LIFT_BOTTOM_Y;
            effectiveTargetX = MOB_LIFT_X;
            doorOpenRef.current = Math.min(1, doorOpenRef.current + doorSpeed);
          }
        } else {
          if (liftYRef.current > MOB_DECK_Y + 1.5) {
            effectiveTargetX = MOB_LIFT_X;
            isRidingLift = true;
            doorOpenRef.current = Math.max(0, doorOpenRef.current - doorSpeed);
            if (doorOpenRef.current < 0.08) {
              liftMovingRef.current = true;
              const remY = liftYRef.current - MOB_DECK_Y;
              const easeFactor = Math.min(1, Math.max(0.25, remY / 45));
              liftYRef.current = Math.max(
                MOB_DECK_Y,
                liftYRef.current - MOB_LIFT_SPEED_PX_SEC * easeFactor * dt
              );
            }
          } else {
            liftYRef.current = MOB_DECK_Y;
            doorOpenRef.current = Math.min(1, doorOpenRef.current + doorSpeed);
            effectiveTargetX = doorOpenRef.current > 0.7 ? MOB_HOME_X : MOB_LIFT_X;
          }
        }
      }

      const dx = effectiveTargetX - r.x;
      const absDx = Math.abs(dx);
      const isWalkingNow = absDx > 1.8 && !isRidingLift;

      // Target pose computed fresh every frame, then smoothly blended into `r`
      const tgt: RigPose = { ...DEFAULT_POSE, x: r.x, facing: 1 };

      // Organic breathing & micro-sway present in all human standing poses
      const breath = Math.sin(now * 0.0024);
      const slowSway = Math.sin(now * 0.0011);

      // Irregular human double-blink generator
      let blinkAmount = 0;
      if (now >= nextBlinkMsRef.current) {
        const blinkElapsed = now - nextBlinkMsRef.current;
        if (blinkElapsed < 140) {
          blinkAmount = Math.sin((blinkElapsed / 140) * Math.PI) * 6.5;
        } else {
          // Schedule next organic blink 2.6s..5.4s later
          nextBlinkMsRef.current = now + 2600 + ((now * 17) % 2800);
        }
      }

      if (isWalkingNow) {
        // === NATURAL HUMAN WALKING KINEMATICS ===
        const walkDir: 1 | -1 = dx >= 0 ? 1 : -1;
        // Smooth deceleration as he approaches his stopping spot
        const speedFactor = Math.min(1, Math.max(0.28, absDx / 42));
        const stepPx = Math.min(absDx, WALK_SPEED_PX_SEC * speedFactor * dt);
        r.x += walkDir * stepPx;
        walkDistAccumRef.current += stepPx;

        const phase = (walkDistAccumRef.current / STRIDE_CYCLE_PX) * Math.PI * 2;
        const env = Math.min(1, absDx / 22);

        tgt.facing = walkDir;
        tgt.lThigh = -Math.sin(phase) * 26 * env;
        tgt.rThigh = -Math.sin(phase + Math.PI) * 26 * env;
        tgt.lKnee = Math.max(0, Math.cos(phase)) * 38 * env;
        tgt.rKnee = Math.max(0, Math.cos(phase + Math.PI)) * 38 * env;

        // Confident opposite-phase human arm swing with relaxed elbow bend
        tgt.lArm = -Math.sin(phase + Math.PI) * 24 * env;
        tgt.rArm = -Math.sin(phase) * 24 * env;
        tgt.lForearm = -(10 + Math.max(0, Math.sin(phase + Math.PI)) * 18) * env;
        tgt.rForearm = -(10 + Math.max(0, Math.sin(phase)) * 18) * env;

        tgt.torsoY = -Math.abs(Math.sin(phase)) * 2.5 * env;
        tgt.torsoLean = 5.5 * env;
        tgt.headTilt = -2.5 * env;
        tgt.eyeX = 3.2;
        tgt.eyeY = 0;
        tgt.topLidL = 0.6;
        tgt.topLidR = 0.6;
        tgt.botLid = 0.4;
        tgt.shadowScale = 1 - Math.abs(Math.sin(phase)) * 0.16 * env;

        // Keep mood timer fresh while walking so his arrival gesture plays right as he plants!
        moodStartMsRef.current = now;
      } else {
        // === STANDING HUMAN ACTING & 3-POSE IDLE LOOP ===
        r.x = lerp(r.x, effectiveTargetX, Math.min(1, dt * 10));
        const moodAge = (now - moodStartMsRef.current) / 1000;
        const activeMood = moodRef.current;

        // While riding inside the glass lift, stand composed facing front/slightly poised!
        // Once doors open at bottom alongside the form, face LEFT (-1) toward the Ticket Form!
        const standingFacing: 1 | -1 =
          isMobile && !isRidingLift && liftYRef.current > MOB_LIFT_BOTTOM_Y - 12 ? -1 : 1;
        tgt.facing = standingFacing;
        tgt.torsoX = isRidingLift ? 0 : slowSway * 1.1;
        tgt.torsoY = breath * 1.15;
        tgt.lThigh = isRidingLift ? 0 : -2.5 + slowSway * 1.2;
        tgt.rThigh = isRidingLift ? 0 : 2.5 - slowSway * 1.2;
        tgt.lKnee = 2;
        tgt.rKnee = 2;
        tgt.lArm = isRidingLift ? 4 : 6 + breath * 1.5;
        tgt.lForearm = isRidingLift ? -8 : -14;
        tgt.rArm = isRidingLift ? -4 : -6 - breath * 1.5;
        tgt.rForearm = isRidingLift ? -8 : -12;
        tgt.shadowScale = 1;

        if (isRidingLift) {
          // Poised elevator ride stance: standing straight, calm centered gaze facing front!
          tgt.torsoLean = 0;
          tgt.headTilt = 0;
          tgt.eyeX = 0;
          tgt.eyeY = 0;
          tgt.botLid = 0.8;
          moodStartMsRef.current = now;
        } else if (activeMood === "wave" && moodAge < 2.2) {
          // Warm human Hello Wave: right arm raised with wrist wave, left hand on hip, happy squinting smile!
          const waveSwing = Math.sin(moodAge * 10.5) * 18;
          tgt.torsoLean = -2;
          tgt.headTilt = -6 + Math.sin(moodAge * 4) * 2;
          tgt.rArm = -114;
          tgt.rForearm = -26 + waveSwing;
          tgt.lArm = 26;
          tgt.lForearm = -48; // Left hand casually on hip
          tgt.eyeX = 1.6;
          tgt.botLid = 2.5; // Warm smiling lower-eyelid squint!
        } else if (activeMood === "salute" && moodAge < 2.4) {
          // Crisp proud human salute + happy squint + gentle nod
          const nod = Math.sin(Math.min(1, moodAge / 0.8) * Math.PI) * 5;
          tgt.torsoLean = -1.5;
          tgt.headTilt = -3 + nod;
          tgt.rArm = -128;
          tgt.rForearm = -58;
          tgt.lArm = 10;
          tgt.lForearm = -16;
          tgt.eyeX = 2.2;
          tgt.botLid = 2.4;
        } else if (activeMood === "alert" && moodAge < 2.8) {
          // Expressive human "really?" shrug: both forearms out, skeptical asymmetrical brow & head tilt!
          const pulse = Math.sin(Math.min(1, moodAge / 0.6) * Math.PI);
          tgt.torsoLean = -2.5;
          tgt.headTilt = -10 + pulse * 3;
          tgt.rArm = -34;
          tgt.rForearm = -48;
          tgt.lArm = 30;
          tgt.lForearm = -44;
          tgt.eyeX = 0.6;
          tgt.eyeY = -0.6;
          tgt.topLidL = 2.4; // Raised/skeptical asymmetrical brow expression!
          tgt.topLidR = 0.2;
        } else if (activeMood === "look-form" && moodAge < 5.5) {
          // Encouraging welcoming gesture toward the Ticket Form + warm nod + active reading eye scan
          const readScan = Math.sin(now * 0.0044) * 1.4;
          const encouragePulse =
            moodAge < 1.2 ? Math.sin((moodAge / 1.2) * Math.PI * 2) : 0;
          tgt.torsoLean = 8.5;
          tgt.torsoX = 2.4;
          tgt.headTilt = 4 + encouragePulse * 5; // Encouraging affirmative nod
          // Open welcoming right-arm gesture pointing gently toward the form
          tgt.rArm = -62 - encouragePulse * 10;
          tgt.rForearm = -22 + encouragePulse * 12;
          tgt.lArm = 20;
          tgt.lForearm = -34;
          tgt.eyeX = 4.2 + readScan;
          tgt.eyeY = 0.5;
          tgt.botLid = 2.1; // Warm encouraging smile squint!
        } else if (activeMood === "nod" && moodAge < 2.2) {
          // Enthusiastic encouraging double-nod + upbeat approving arm pump!
          const cheer = Math.sin(moodAge * Math.PI * 3.2);
          tgt.torsoLean = 2;
          tgt.headTilt = cheer * 7.5;
          tgt.rArm = -82 + cheer * 14;
          tgt.rForearm = -48 + cheer * 12;
          tgt.lArm = -38 - cheer * 10;
          tgt.lForearm = -42;
          tgt.eyeX = 2.8;
          tgt.botLid = 2.5; // Big warm approving squint!
        } else if (activeMood === "watch" && moodAge < 3.0) {
          // Explicit Wristwatch Check (e.g., on Ring 7+)
          tgt.torsoLean = 2;
          tgt.headTilt = 16;
          tgt.lArm = -56;
          tgt.lForearm = -74;
          tgt.rArm = -8;
          tgt.rForearm = -18;
          tgt.eyeX = -2.4;
          tgt.eyeY = 2.6;
          tgt.topLidL = 1.8;
          tgt.topLidR = 1.8;
        } else {
          // === 3-POSE HUMAN IDLE ACTING LOOP (13.5s full cycle = 4.5s per pose) ===
          const cycleSec = ((now - idleCycleStartMsRef.current) / 1000) % 13.5;

          if (cycleSec < 4.5) {
            // POSE 1: Authentic Wristwatch Check (lifts wrist, tilts head, reads time, subtle nod)
            const localT = cycleSec;
            if (localT < 3.4) {
              const tinyNod = localT > 2.2 ? Math.sin((localT - 2.2) * Math.PI * 2) * 3 : 0;
              tgt.torsoLean = 2;
              tgt.headTilt = 15 + tinyNod;
              tgt.lArm = -56;
              tgt.lForearm = -74;
              tgt.rArm = -10;
              tgt.rForearm = -20;
              tgt.eyeX = -2.2;
              tgt.eyeY = 2.5;
              tgt.topLidL = 1.6;
              tgt.topLidR = 1.6;
            }
          } else if (cycleSec < 9.0) {
            // POSE 2: Thoughtful Human Pondering (right hand to chin, left hand on hip, eyes glance thoughtfully)
            tgt.torsoLean = -1.5;
            tgt.headTilt = -4 + slowSway * 2;
            tgt.rArm = -52;
            tgt.rForearm = -76;
            tgt.lArm = 26;
            tgt.lForearm = -48;
            tgt.eyeX = 2.8 + Math.sin(now * 0.0018) * 1.6;
            tgt.eyeY = -0.8;
            tgt.topLidL = 1.1;
            tgt.topLidR = 1.1;
          } else {
            // POSE 3: Confident Attentive Concierge Stance (hands loosely poised, calm gaze toward bell & form)
            tgt.torsoLean = 3.5;
            tgt.headTilt = 2 + slowSway * 2;
            tgt.rArm = -14;
            tgt.rForearm = -26;
            tgt.lArm = 16;
            tgt.lForearm = -30;
            tgt.eyeX = 3.4 + Math.sin(now * 0.0015) * 1.4;
            tgt.eyeY = 0.2;
            tgt.botLid = 1.2;
          }
        }
      }

      // Layer organic blink on top of current eyelid expression
      tgt.topLidL = Math.max(tgt.topLidL, blinkAmount);
      tgt.topLidR = Math.max(tgt.topLidR, blinkAmount);

      // Smooth exponential damping (creates natural human momentum & zero robotic snapping!)
      const limbSmooth = 1 - Math.exp(-10.5 * dt);
      const faceSmooth = 1 - Math.exp(-14 * dt);
      const lidSmooth = 1 - Math.exp(-24 * dt);

      r.facing = lerp(r.facing, tgt.facing, limbSmooth);
      r.lThigh = lerp(r.lThigh, tgt.lThigh, limbSmooth);
      r.lKnee = lerp(r.lKnee, tgt.lKnee, limbSmooth);
      r.rThigh = lerp(r.rThigh, tgt.rThigh, limbSmooth);
      r.rKnee = lerp(r.rKnee, tgt.rKnee, limbSmooth);
      r.lArm = lerp(r.lArm, tgt.lArm, limbSmooth);
      r.lForearm = lerp(r.lForearm, tgt.lForearm, limbSmooth);
      r.rArm = lerp(r.rArm, tgt.rArm, limbSmooth);
      r.rForearm = lerp(r.rForearm, tgt.rForearm, limbSmooth);
      r.torsoX = lerp(r.torsoX, tgt.torsoX, limbSmooth);
      r.torsoY = lerp(r.torsoY, tgt.torsoY, limbSmooth);
      r.torsoLean = lerp(r.torsoLean, tgt.torsoLean, limbSmooth);
      r.headTilt = lerp(r.headTilt, tgt.headTilt, faceSmooth);
      r.eyeX = lerp(r.eyeX, tgt.eyeX, faceSmooth);
      r.eyeY = lerp(r.eyeY, tgt.eyeY, faceSmooth);
      r.topLidL = lerp(r.topLidL, tgt.topLidL, lidSmooth);
      r.topLidR = lerp(r.topLidR, tgt.topLidR, lidSmooth);
      r.botLid = lerp(r.botLid, tgt.botLid, lidSmooth);
      r.shadowScale = lerp(r.shadowScale, tgt.shadowScale, limbSmooth);

      commitRigToDOM(r);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isSectionVisible, concierge.isPresent, isMobile, commitRigToDOM]);

  const handleBellClick = () => {
    playServiceBellSound();
    setRingKey((k) => k + 1);
    setIsDepressed(true);
    window.setTimeout(() => setIsDepressed(false), 150);
    onRingBell();
  };

  const bellPrompt =
    ringCount === 0
      ? "RING BELL ↓"
      : ringCount === 1
        ? "RING AGAIN (1/3) ↓"
        : ringCount === 2
          ? "ONE MORE RING (2/3) ↓"
          : "RING BELL ↓";

  const clampedPointerPct = Math.max(18, Math.min(86, balloonAnchorPct));

  return (
    <div className="relative w-full max-w-[470px] mx-auto lg:mx-0 select-none">
      {/* Fixed-Height Air-Filled Balloon Speech Bubble (Zero Vertical Shift Across All Messages) */}
      <div className="relative h-[82px] lg:h-[86px] mb-1 flex items-end">
        {concierge.message ? (
          <div
            key={concierge.nonce}
            role={concierge.mood === "alert" ? "alert" : "status"}
            aria-live={concierge.mood === "alert" ? "assertive" : "polite"}
            style={{ transformOrigin: `${clampedPointerPct}% 100%` }}
            className={`relative w-full h-[76px] lg:h-[80px] flex flex-col justify-center metallic-black-surface text-[#FFFFFF] border px-3.5 py-2 lg:px-4 lg:py-2.5 rounded-none shadow-[0_14px_28px_rgba(0,0,0,0.52)] concierge-balloon-pop ${
              concierge.mood === "alert"
                ? "border-[#E63216] border-l-[3px]"
                : "border-[rgba(255,255,255,0.28)]"
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1 shrink-0">
              <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#E63216]">
                {concierge.mood === "alert" && (
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    className="w-3.5 h-3.5 text-[#E63216] shrink-0"
                  >
                    <path d="M12 3 2 20h20L12 3z" />
                    <line x1="12" y1="9" x2="12" y2="14" />
                    <circle cx="12" cy="17.2" r="0.8" fill="currentColor" />
                  </svg>
                )}
                <span>
                  {concierge.speaker === "bell"
                    ? "STUDIO · RINGING"
                    : concierge.mood === "alert"
                      ? "CHECK INPUT"
                      : concierge.mood === "salute"
                        ? "ASSISTANT · SENT"
                        : concierge.zone === "form"
                          ? "ASSISTANT · LISTENING"
                          : "ASSISTANT · ONLINE"}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-[#FFFFFF]/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E63216] animate-pulse" />
                <span>{concierge.mood === "alert" ? "ACTION" : "LIVE"}</span>
              </span>
            </div>
            <p className="font-sans text-[13px] sm:text-[13.5px] font-medium leading-[1.34] text-[#FFFFFF] line-clamp-2">
              {concierge.message}
            </p>
            <span
              aria-hidden="true"
              style={{ left: `${clampedPointerPct}%` }}
              className={`absolute -bottom-[6px] -translate-x-1/2 w-3 h-3 bg-[#050506] border-r border-b rotate-45 transition-all duration-300 ${
                concierge.mood === "alert"
                  ? "border-[#E63216]"
                  : "border-[rgba(255,255,255,0.28)]"
              }`}
            />
            {/* Crisp Signal Stem Connecting Straight Down Toward Bot Mouth / Bell */}
            <span
              aria-hidden="true"
              style={{ left: `${clampedPointerPct}%` }}
              className="pointer-events-none absolute -bottom-[24px] -translate-x-1/2 flex flex-col items-center gap-[3px] concierge-mouth-signal transition-all duration-300"
            >
              <span className="w-[2px] h-[7px] bg-[#FFFFFF]" />
              <span className="w-[4px] h-[4px] rounded-full bg-[#0A0A0B] border border-[#FFFFFF]" />
              <span className="w-[3px] h-[3px] rounded-full bg-[#FFFFFF]" />
            </span>
          </div>
        ) : (
          <div className="w-full pb-1">
            <span className="inline-block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#FFFFFF]/85">
              RING THE BELL 3 TIMES TO SUMMON ASSISTANT
            </span>
          </div>
        )}
      </div>

      {/* 3D Machined Help Desk Platform + Enlarged Concierge Bot + Service Bell */}
      <div className="relative w-full pointer-events-none">
        <svg
          viewBox={isMobile ? "0 -22 420 382" : "0 -26 460 218"}
          className="w-full h-auto overflow-visible"
          role="group"
          aria-label="3D Help Desk Platform with Expressive Bipedal Concierge Bot and Service Bell"
        >
          <defs>
            <clipPath id={`${uid}-entrance-clip`}>
              <rect x="0" y="-36" width="470" height="430" />
            </clipPath>
            <clipPath id={`${uid}-visor-clip`}>
              <rect x="-15.5" y="-85" width="31" height="14" rx="5" />
            </clipPath>

            <linearGradient id={`${uid}-bot-dome`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F2F5FC" />
              <stop offset="46%" stopColor="#8A93A8" />
              <stop offset="100%" stopColor="#2A2F3B" />
            </linearGradient>
            <linearGradient id={`${uid}-bot-head`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B4252" />
              <stop offset="52%" stopColor="#171A22" />
              <stop offset="100%" stopColor="#07080B" />
            </linearGradient>
            <linearGradient id={`${uid}-bot-armor`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E6EBF5" />
              <stop offset="50%" stopColor="#A6AEBF" />
              <stop offset="100%" stopColor="#4F5668" />
            </linearGradient>
            <linearGradient id={`${uid}-bot-dark`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2E3340" />
              <stop offset="100%" stopColor="#0B0C10" />
            </linearGradient>

            <radialGradient id={`${uid}-bell-dome`} cx="34%" cy="24%" r="74%">
              <stop offset="0%" stopColor="#9DA6BB" />
              <stop offset="22%" stopColor="#4A5264" />
              <stop offset="56%" stopColor="#1B1E27" />
              <stop offset="86%" stopColor="#0A0B0F" />
              <stop offset="100%" stopColor="#040406" />
            </radialGradient>
            <linearGradient id={`${uid}-bell-base-metal`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#090A0E" />
              <stop offset="24%" stopColor="#3B4150" />
              <stop offset="50%" stopColor="#181B22" />
              <stop offset="78%" stopColor="#2F3544" />
              <stop offset="100%" stopColor="#08090C" />
            </linearGradient>
            <radialGradient id={`${uid}-plunger-cap`} cx="35%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#FF967D" />
              <stop offset="42%" stopColor="#E63216" />
              <stop offset="100%" stopColor="#7C1204" />
            </radialGradient>
            <radialGradient id={`${uid}-bell-spotlight`} cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.16" />
              <stop offset="48%" stopColor="#FF5C3D" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#FF5C3D" stopOpacity="0" />
            </radialGradient>

            <linearGradient id={`${uid}-deck-top`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#323745" />
              <stop offset="45%" stopColor="#1D202A" />
              <stop offset="100%" stopColor="#12141B" />
            </linearGradient>
            <linearGradient id={`${uid}-deck-front`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#151820" />
              <stop offset="55%" stopColor="#0A0B0F" />
              <stop offset="100%" stopColor="#040406" />
            </linearGradient>

            {/* Warm Studio Cabin Bulb Cone Lighting Lift Interior While Moving */}
            <linearGradient id={`${uid}-cabin-light`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFF4DC" stopOpacity="0.62" />
              <stop offset="45%" stopColor="#FFD8A8" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#FFD8A8" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* === LAYER 1: 3D ARCHITECTURAL STAGE PLATFORM (Top Deck + Vertical Glass Lift Shaft on Mobile) === */}
          {isMobile ? (
            <g>
              {/* Top Horizontal Help Desk Walkway Leading Straight Into the Glass Lift */}
              <rect x="0" y="102" width="358" height="22" fill="rgba(10,10,11,0.45)" transform="translate(0, 8)" />
              <rect x="0" y="103" width="358" height="20" fill="#07080B" transform="translate(0, 4)" />
              <rect x="0" y="103" width="358" height="18" fill="#181B24" stroke="rgba(255,255,255,0.22)" strokeWidth="0.85" />
              <line x1="0" y1="121" x2="358" y2="121" stroke="#E63216" strokeOpacity="0.65" strokeWidth="1.2" />
              <line x1="10" y1="112" x2="350" y2="112" stroke="rgba(255,255,255,0.2)" strokeWidth="1" strokeDasharray="5 7" />

              {/* Home Station Pad on Top Deck */}
              <rect
                x={MOB_HOME_X - 16}
                y={MOB_DECK_Y - 5}
                width="32"
                height="10"
                fill="#0D0F14"
                stroke="#E63216"
                strokeOpacity="0.7"
                strokeWidth="0.9"
              />

              {/* Vertical Glass Elevator Shaft Structure + Overhead Cogwheel, Twin Hoist Strings & Counterweight */}
              <g>
                {/* Recessed Dark Shaft Backdrop */}
                <rect
                  x={MOB_LIFT_X - 28}
                  y="-4"
                  width="56"
                  height="324"
                  fill="rgba(5, 6, 8, 0.46)"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="0.9"
                />
                {/* Left & Right Machined Steel Guide Rails */}
                <line x1={MOB_LIFT_X - 25} y1="-4" x2={MOB_LIFT_X - 25} y2="320" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                <line x1={MOB_LIFT_X + 25} y1="-4" x2={MOB_LIFT_X + 25} y2="320" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                {/* Shaft Floor Level Ticks */}
                <line x1={MOB_LIFT_X - 28} y1={MOB_DECK_Y + 4} x2={MOB_LIFT_X + 28} y2={MOB_DECK_Y + 4} stroke="rgba(230,50,22,0.45)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1={MOB_LIFT_X - 28} y1={MOB_LIFT_BOTTOM_Y + 4} x2={MOB_LIFT_X + 28} y2={MOB_LIFT_BOTTOM_Y + 4} stroke="#E63216" strokeWidth="1.4" />

                {/* Moving Steel Counterweight Block (travels opposite to cabin along right rear track) */}
                <line x1={MOB_LIFT_X + 18} y1="-4" x2={MOB_LIFT_X + 18} y2="316" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8" />
                <rect
                  ref={liftCounterweightRef}
                  x={MOB_LIFT_X + 14}
                  y="260"
                  width="8"
                  height="26"
                  fill="#262A36"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="0.7"
                />

                {/* Twin Taut Steel Hoist Strings Descending From Cogwheel Into Cabin Roof */}
                <line
                  ref={liftCableLeftRef}
                  x1={MOB_LIFT_X - 6}
                  y1="-4"
                  x2={MOB_LIFT_X - 6}
                  y2={MOB_DECK_Y - 106}
                  stroke="rgba(255,255,255,0.46)"
                  strokeWidth="1"
                />
                <line
                  ref={liftCableRightRef}
                  x1={MOB_LIFT_X + 6}
                  y1="-4"
                  x2={MOB_LIFT_X + 6}
                  y2={MOB_DECK_Y - 106}
                  stroke="rgba(255,255,255,0.46)"
                  strokeWidth="1"
                />

                {/* Overhead Machined Rotating Cogwheel / Hoist Pulley Crown */}
                <g transform={`translate(${MOB_LIFT_X}, -4)`}>
                  <rect x="-28" y="-8" width="56" height="8" fill="#12141B" stroke="rgba(255,255,255,0.2)" strokeWidth="0.7" />
                  <g ref={liftCogRef}>
                    {/* 8 Precision Gear Teeth */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <rect
                        key={deg}
                        x="-1.8"
                        y="-13.5"
                        width="3.6"
                        height="4"
                        fill="#7B849B"
                        transform={`rotate(${deg})`}
                      />
                    ))}
                    <circle cx="0" cy="0" r="10.2" fill="#232732" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
                    <circle cx="0" cy="0" r="5.5" fill="#0B0C10" stroke="#E63216" strokeWidth="0.9" />
                    <line x1="-8" y1="0" x2="8" y2="0" stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" />
                    <line x1="0" y1="-8" x2="0" y2="8" stroke="rgba(255,255,255,0.3)" strokeWidth="0.9" />
                    <circle cx="0" cy="0" r="2" fill="#FFFFFF" />
                  </g>
                </g>

                {/* Bottom Shaft Buffer Base */}
                <rect x={MOB_LIFT_X - 28} y="314" width="56" height="7" fill="#090A0E" stroke="rgba(255,255,255,0.2)" strokeWidth="0.8" />
                <rect x={MOB_LIFT_X - 28} y="319" width="56" height="2.5" fill="#E63216" />
              </g>

              {/* Moving Glass Lift Cabin — BACK LAYER (Interior Bulb Light Cone + Tiny Matte Red Blinker) */}
              <g ref={liftBackRef} transform={`translate(${MOB_LIFT_X}, ${MOB_DECK_Y})`}>
                {/* Cabin Interior Back Glass Wall */}
                <rect
                  x="-24"
                  y="-104"
                  width="48"
                  height="104"
                  fill="rgba(16, 18, 25, 0.62)"
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="0.8"
                />
                {/* Warm Interior Cabin Bulb Light Cone (Brightens While Moving!) */}
                <g ref={liftBulbGlowRef} opacity="0.26">
                  <polygon points="-5,-100 5,-100 22,-4 -22,-4" fill={`url(#${uid}-cabin-light)`} />
                  <circle cx="0" cy="-100" r="3.2" fill="#FFF8E6" />
                </g>
                {/* Subtle Vertical Back-Wall Reflection */}
                <line x1="-14" y1="-100" x2="-14" y2="-4" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
                {/* Cabin Machined Ceiling + Tiny Matte Red Blinker Beacon */}
                <rect x="-25" y="-108" width="50" height="6" fill="#14171F" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
                <rect x="-4" y="-102" width="8" height="2.2" fill="#FFF4DC" />
                {/* Tiny Matte Red Warning Blinker Bulb on Top-Left Roof */}
                <rect x="-21" y="-111.5" width="4.5" height="3.5" fill="#181B24" />
                <circle
                  ref={liftBlinkerRef}
                  cx="-18.75"
                  cy="-112.2"
                  r="2.3"
                  fill="#5C140A"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="0.5"
                />
                {/* Cabin Machined Floor Plate */}
                <rect x="-25" y="-1" width="50" height="7" fill="#181C26" stroke="rgba(255,255,255,0.28)" strokeWidth="0.8" />
                <rect x="-25" y="6" width="50" height="2.5" fill="#E63216" />
              </g>
            </g>
          ) : (
            <g>
              {/* Soft Studio Grounding Shadow + Recessed Vermilion Plinth Underglow */}
              <polygon points="10,180 450,180 442,190 18,190" fill="rgba(0,0,0,0.58)" />
              <rect x="26" y="180" width="408" height="2.4" fill="#E63216" fillOpacity="0.72" />

              {/* Chamfered Brushed Obsidian Counter Top Deck */}
              <polygon
                points="16,134 444,134 456,156 4,156"
                fill={`url(#${uid}-deck-top)`}
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="0.9"
              />
              {/* Crisp Back-Edge Architectural Specular Lip */}
              <line x1="17" y1="135" x2="443" y2="135" stroke="rgba(255,255,255,0.34)" strokeWidth="0.8" />
              {/* Subtle Runway Guide Track + Coordinate Ticks */}
              <line
                x1="34"
                y1="146"
                x2="306"
                y2="146"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              {[44, 88, 132, 176, 220, 264, 308].map((tx) => (
                <line
                  key={tx}
                  x1={tx}
                  y1="151"
                  x2={tx}
                  y2="154"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="0.8"
                />
              ))}

              {/* Home & Form-Peek Station Pads */}
              <ellipse
                cx={X_HOME}
                cy={PLATFORM_Y}
                rx="23"
                ry="4.4"
                fill="rgba(0,0,0,0.32)"
                stroke="#E63216"
                strokeOpacity="0.62"
                strokeWidth="0.95"
              />
              <ellipse
                cx={X_FORM_PEEK}
                cy={PLATFORM_Y}
                rx="20"
                ry="3.8"
                fill="rgba(0,0,0,0.22)"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />

              {/* Machined Front Fascia Plate with Corner Rivets & Recessed Nameplate Bezel */}
              <rect
                x="4"
                y="156"
                width="452"
                height="24"
                fill={`url(#${uid}-deck-front)`}
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="0.85"
              />
              <line x1="4" y1="156.5" x2="456" y2="156.5" stroke="rgba(255,255,255,0.42)" strokeWidth="1" />
              {/* Corner Micro-Rivets */}
              {[12, 448].map((rx) => (
                <g key={rx}>
                  <circle cx={rx} cy="162" r="1.2" fill="#3C4252" stroke="rgba(255,255,255,0.25)" strokeWidth="0.4" />
                  <circle cx={rx} cy="174" r="1.2" fill="#3C4252" stroke="rgba(255,255,255,0.25)" strokeWidth="0.4" />
                </g>
              ))}
              {/* Minimalist Machined Center Accent Bar */}
              <rect
                x="164"
                y="166.5"
                width="132"
                height="3"
                fill="#050507"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="0.6"
              />
              <circle cx="156" cy="168" r="1.4" fill="#E63216" />
              <circle cx="304" cy="168" r="1.4" fill="#E63216" />
            </g>
          )}

          {/* === LAYER 2: INTERACTIVE 3D SERVICE BELL (Hanging Wall Bell on Mobile Lift Wall, Desk Dome Bell on Desktop) === */}
          {isMobile ? (
            <g
              transform={`translate(${MOB_BELL_X}, 10)`}
              role="button"
              tabIndex={0}
              aria-label="Ring hanging wall bell"
              onClick={handleBellClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleBellClick();
                }
              }}
              className="pointer-events-auto cursor-pointer outline-none group"
            >
              {/* Generous Invisible Touch Target */}
              <rect x="-54" y="-16" width="102" height="82" fill="transparent" />

              {/* Cantilevered Steel Wall Bracket Bolted to Top-Left Side of Lift Shaft */}
              <path
                d="M 42 0 L -4 0 M 42 14 L 24 0"
                fill="none"
                stroke="#C6CEDF"
                strokeWidth="2.4"
                strokeLinecap="square"
              />
              <rect x="38" y="-5" width="5" height="22" fill="#181B24" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
              <circle cx="40.5" cy="0" r="1.1" fill="#E63216" />
              <circle cx="40.5" cy="12" r="1.1" fill="#E63216" />

              {/* First-Visit Animated Prompt + Moving Arrow Pointing Right at the Hanging Bell */}
              {ringCount === 0 && (
                <g transform="translate(-76, 26)" className="pointer-events-none">
                  <text
                    x="0"
                    y="0"
                    textAnchor="end"
                    className="font-mono text-[9.5px] font-bold uppercase tracking-[0.12em]"
                    fill="#FFFFFF"
                  >
                    RING BELL
                  </text>
                  <g className="bell-arrow-nudge">
                    <line x1="8" y1="-3.5" x2="36" y2="-3.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="square" />
                    <polyline points="30,-8 37,-3.5 30,1" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="square" strokeLinejoin="miter" />
                  </g>
                </g>
              )}

              {/* Soundwave Ripples Around Hanging Bell on Click */}
              {ringKey > 0 && (
                <g key={`mob-rip-${ringKey}`} transform="translate(0, 32)" className="pointer-events-none">
                  <path d="M -28 -8 A 30 30 0 0 0 -28 16" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" className="bell-ring-ripple" />
                  <path d="M 28 -8 A 30 30 0 0 1 28 16" fill="none" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" className="bell-ring-ripple" />
                </g>
              )}

              {/* Swinging Hanging Bell Assembly */}
              <g key={`mob-bell-${ringKey}`} className={ringKey > 0 ? "wall-bell-swing" : undefined}>
                {/* Suspension Hook & Rod */}
                <line x1="0" y1="0" x2="0" y2="11" stroke="#DCE2EE" strokeWidth="2" />
                <circle cx="0" cy="11" r="2.6" fill="#E63216" stroke="#FFFFFF" strokeWidth="0.7" />
                {/* 3D Machined Flared Hanging Bell Body */}
                <path
                  d="M -14 14 C -15 24, -18 38, -24 44 L 24 44 C 18 38, 15 24, 14 14 C 12 10, -12 10, -14 14 Z"
                  fill={`url(#${uid}-bell-dome)`}
                  stroke="rgba(255,255,255,0.34)"
                  strokeWidth="1"
                  className="transition-colors duration-200 group-hover:stroke-[#FFFFFF]"
                />
                {/* Specular Vertical Metallic Sheen on Bell */}
                <path
                  d="M -9 16 C -10 24, -12 34, -16 40"
                  fill="none"
                  stroke="rgba(255,255,255,0.36)"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                {/* Machined Flared Lip + Glowing Vermilion Clapper Ball */}
                <rect x="-25" y="43" width="50" height="3.2" fill="#0B0C10" stroke="rgba(255,255,255,0.28)" strokeWidth="0.7" />
                <circle
                  cx="0"
                  cy="49"
                  r="4.2"
                  fill="#FF4A2B"
                  stroke="#FFFFFF"
                  strokeOpacity="0.65"
                  strokeWidth="0.8"
                  className={!concierge.isPresent ? "bell-cap-pulse" : undefined}
                />
              </g>
            </g>
          ) : (
            <g
              transform={`translate(${X_BELL}, ${PLATFORM_Y})`}
              role="button"
              tabIndex={0}
              aria-label="Ring service bell"
              onClick={handleBellClick}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleBellClick();
                }
              }}
              className="pointer-events-auto cursor-pointer outline-none group"
            >
              <rect x="-58" y="-84" width="116" height="92" fill="transparent" />

              {/* Subtle Studio Spotlight Aura Framing the Bell */}
              <ellipse cx="0" cy="-24" rx="56" ry="38" fill={`url(#${uid}-bell-spotlight)`} className="pointer-events-none" />

              {/* Deep Contact Shadow + Subtle Counter Reflection */}
              <ellipse cx="0" cy="2.2" rx="44" ry="6.2" fill="rgba(0,0,0,0.72)" />
              <ellipse cx="0" cy="1.2" rx="39" ry="4.2" fill="rgba(0,0,0,0.88)" />

              {/* Crisp Interactive Prompt Label */}
              <text
                x="0"
                y="-64"
                textAnchor="middle"
                className="font-mono text-[9.5px] font-bold uppercase tracking-[0.14em]"
                fill="#FFFFFF"
                fillOpacity={concierge.isPresent ? "0.8" : "1"}
              >
                {bellPrompt}
              </text>

              {/* Triple Concentric Acoustic Shockwave Arcs on Click */}
              {ringKey > 0 && (
                <g key={ringKey} className="pointer-events-none">
                  <path
                    d="M -38 -24 A 42 42 0 0 1 38 -24"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    className="bell-ring-ripple"
                  />
                  <path
                    d="M -50 -32 A 54 54 0 0 1 50 -32"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.68"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    className="bell-ring-ripple"
                  />
                  <path
                    d="M -60 -39 A 64 64 0 0 1 60 -39"
                    fill="none"
                    stroke="#FF785A"
                    strokeOpacity="0.52"
                    strokeWidth="0.9"
                    strokeLinecap="round"
                    className="bell-ring-ripple"
                  />
                </g>
              )}

              {/* Machined Striker Plunger Assembly (Physically Depresses on Click) */}
              <g
                style={{
                  transform: isDepressed ? "translateY(3.8px)" : "translateY(0px)",
                  transition: "transform 80ms ease-out",
                }}
              >
                {/* Brushed Steel Plunger Stem */}
                <rect x="-3.4" y="-47" width="6.8" height="10" fill={`url(#${uid}-bell-base-metal)`} stroke="rgba(255,255,255,0.22)" strokeWidth="0.5" />
                {/* Plunger Rim Collar */}
                <ellipse cx="0" cy="-46.5" rx="10.2" ry="3.2" fill="#0B0C10" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" />
                {/* 3D Domed Vermilion Striker Cap */}
                <ellipse
                  cx="0"
                  cy="-48.2"
                  rx="9.4"
                  ry="3.4"
                  fill={`url(#${uid}-plunger-cap)`}
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="0.75"
                  className={!concierge.isPresent ? "bell-cap-pulse" : undefined}
                />
                {/* Crisp Pinpoint Specular Highlight on Plunger Cap */}
                <ellipse cx="-2.8" cy="-49.2" rx="3.2" ry="1" fill="#FFFFFF" fillOpacity="0.68" />
              </g>

              {/* Top Seating Washer Collar */}
              <ellipse cx="0" cy="-38.2" rx="8.5" ry="2.4" fill="#171A22" stroke="rgba(255,255,255,0.34)" strokeWidth="0.65" />

              {/* High-Relief Brushed Gunmetal/Obsidian Bell Dome */}
              <path
                d="M -38 -8 C -38 -40, 38 -40, 38 -8 Z"
                fill={`url(#${uid}-bell-dome)`}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1"
                className="transition-all duration-200 group-hover:stroke-[#FFFFFF]"
              />
              {/* Primary Curved Studio Softbox Highlight (Upper-Left) */}
              <path
                d="M -25 -15 C -23 -30, -9 -35.5, 4 -35.5"
                fill="none"
                stroke="rgba(255,255,255,0.52)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Secondary Fine Glint Arc */}
              <path
                d="M -18 -13 C -17 -23, -8 -29, 0 -29.5"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
                strokeLinecap="round"
              />
              {/* Warm Vermilion Rim Bounce Reflection on Right Flank */}
              <path
                d="M 29 -13 C 28 -22, 22 -28.5, 14 -32.5"
                fill="none"
                stroke="#E63216"
                strokeOpacity="0.48"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              {/* Horizon Band Sheen Above Bell Skirt */}
              <line x1="-35.5" y1="-10.5" x2="35.5" y2="-10.5" stroke="rgba(255,255,255,0.14)" strokeWidth="0.9" />

              {/* Multi-Tiered Lathe-Turned Obsidian-Steel Pedestal Base */}
              <rect
                x="-41"
                y="-8.5"
                width="82"
                height="4.2"
                rx="1.2"
                fill={`url(#${uid}-bell-base-metal)`}
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.7"
              />
              <rect
                x="-44"
                y="-4.3"
                width="88"
                height="4.8"
                rx="1.2"
                fill="#07080B"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="0.75"
              />
              {/* Precision Vermilion Accent Groove Line */}
              <line x1="-42.5" y1="-4.3" x2="42.5" y2="-4.3" stroke="#E63216" strokeOpacity="0.72" strokeWidth="0.9" />
            </g>
          )}

          {/* === LAYER 3: HUMAN-ACTING FULL-BODY BIPEDAL CONCIERGE BOT === */}
          <g clipPath={`url(#${uid}-entrance-clip)`}>
            <g ref={botCarrierRef} className="pointer-events-none">
              <ellipse
                ref={botShadowRef}
                cx="0"
                cy="1"
                rx="18"
                ry="4"
                fill="rgba(0,0,0,0.68)"
              />

              <g ref={botFacingRef}>
                {/* FAR ARM (Left Arm with Glowing Vermilion WRISTWATCH) */}
                <g transform="translate(8, -56)">
                  <g ref={leftArmRef}>
                    <circle cx="0" cy="0" r="3.4" fill="#687085" stroke="rgba(255,255,255,0.25)" strokeWidth="0.6" />
                    <line
                      x1="0"
                      y1="0"
                      x2="0.5"
                      y2="13"
                      stroke="#7D869C"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <g transform="translate(0.5, 13)">
                      <g ref={leftForearmRef}>
                        <circle cx="0" cy="0" r="2.2" fill="#2A2F3C" stroke="#E63216" strokeWidth="0.7" />
                        <line
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="12"
                          stroke="#A6AEBF"
                          strokeWidth="3.8"
                          strokeLinecap="round"
                        />
                        {/* Machined Wristwatch Strap + Glowing Vermilion Dial */}
                        <rect x="-2.4" y="6.8" width="6.2" height="3.2" rx="0.8" fill="#0B0C10" stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" />
                        <circle cx="0.8" cy="8.4" r="1.45" fill="#FF4A2B" />
                        <circle cx="0.8" cy="8.4" r="0.5" fill="#FFFFFF" />
                        <circle cx="1" cy="13.5" r="2.6" fill="#DCE2EE" />
                      </g>
                    </g>
                  </g>
                </g>

                {/* FAR LEG (Right Leg) */}
                <g transform="translate(5, -32)">
                  <g ref={rightThighRef}>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="15"
                      stroke="#5C6478"
                      strokeWidth="5.2"
                      strokeLinecap="round"
                    />
                    <g transform="translate(0, 15)">
                      <g ref={rightShinRef}>
                        <circle cx="0" cy="0" r="2.6" fill="#171A22" stroke="#C4250D" strokeWidth="1" />
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="14.5"
                          stroke="#7B849B"
                          strokeWidth="4.6"
                          strokeLinecap="round"
                        />
                        <path
                          d="M -3.5 15 L 8.5 15"
                          stroke="#9EA7BA"
                          strokeWidth="4.2"
                          strokeLinecap="square"
                        />
                      </g>
                    </g>
                  </g>
                </g>

                {/* NEAR LEG (Left Leg) */}
                <g transform="translate(-5, -32)">
                  <g ref={leftThighRef}>
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="15"
                      stroke="#A2ABC0"
                      strokeWidth="5.4"
                      strokeLinecap="round"
                    />
                    <g transform="translate(0, 15)">
                      <g ref={leftShinRef}>
                        <circle cx="0" cy="0" r="2.8" fill="#171A22" stroke="#FF4A2B" strokeWidth="1.1" />
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="14.5"
                          stroke="#D2D9E8"
                          strokeWidth="4.8"
                          strokeLinecap="round"
                        />
                        <path
                          d="M -3.5 15 L 9.5 15"
                          stroke="#FFFFFF"
                          strokeWidth="4.4"
                          strokeLinecap="square"
                        />
                      </g>
                    </g>
                  </g>
                </g>

                {/* SCULPTED TORSO, NEAR ARM & EXPRESSIVE HEAD */}
                <g ref={botTorsoRef}>
                  <rect x="-8" y="-36" width="16" height="6" rx="1.5" fill="#12141B" stroke="rgba(255,255,255,0.2)" strokeWidth="0.6" />
                  <path
                    d="M -13.5 -60 L 13.5 -60 L 10.5 -35 L -10.5 -35 Z"
                    fill={`url(#${uid}-bot-armor)`}
                    stroke="rgba(10,10,11,0.35)"
                    strokeWidth="0.9"
                  />
                  <path
                    d="M -7 -57 L 7 -57 L 5.5 -40 L -5.5 -40 Z"
                    fill={`url(#${uid}-bot-dark)`}
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="0.65"
                  />
                  <rect x="-2.2" y="-52" width="4.4" height="7" rx="1" fill="#E63216" />
                  <rect x="-1" y="-50.5" width="2" height="3.2" rx="0.4" fill="#FFA285" />

                  {/* NEAR ARM (Right Arm: Waves Hello, Pondering Chin-Rest, Shrugs & Salutes) */}
                  <g transform="translate(-10.5, -56)">
                    <g ref={rightArmRef}>
                      <circle cx="0" cy="0" r="3.8" fill="#DCE2EE" stroke="rgba(10,10,11,0.3)" strokeWidth="0.7" />
                      <line
                        x1="0"
                        y1="0"
                        x2="0.6"
                        y2="13.5"
                        stroke="#C6CEDF"
                        strokeWidth="4.4"
                        strokeLinecap="round"
                      />
                      <g transform="translate(0.6, 13.5)">
                        <g ref={rightForearmRef}>
                          <circle cx="0" cy="0" r="2.4" fill="#171A22" stroke="#FF4A2B" strokeWidth="0.8" />
                          <line
                            x1="0"
                            y1="0"
                            x2="1"
                            y2="12.5"
                            stroke="#ECEFF6"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                          <circle cx="1" cy="14" r="2.8" fill="#FFFFFF" stroke="rgba(10,10,11,0.25)" strokeWidth="0.6" />
                        </g>
                      </g>
                    </g>
                  </g>

                  <rect x="-6.5" y="-65" width="13" height="5.5" rx="1" fill="#101218" />

                  {/* HIGH-DETAIL HEAD WITH EXPRESSIVE EYELIDS & BROW LANGUAGE */}
                  <g ref={botHeadRef}>
                    <rect x="-23.5" y="-82" width="3.5" height="10" rx="1.2" fill="#2A2F3C" stroke="#E63216" strokeWidth="0.6" />
                    <rect x="20" y="-82" width="3.5" height="10" rx="1.2" fill="#2A2F3C" stroke="#E63216" strokeWidth="0.6" />

                    <path
                      d="M -18 -85 C -18 -101, 18 -101, 18 -85 Z"
                      fill={`url(#${uid}-bot-dome)`}
                      stroke="rgba(255,255,255,0.42)"
                      strokeWidth="0.85"
                    />
                    <rect
                      x="-21"
                      y="-90"
                      width="42"
                      height="24"
                      rx="9"
                      fill={`url(#${uid}-bot-head)`}
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="0.95"
                    />
                    <rect
                      x="-15.5"
                      y="-85"
                      width="31"
                      height="14"
                      rx="5"
                      fill="#040406"
                      stroke="rgba(255,255,255,0.12)"
                      strokeWidth="0.7"
                    />

                    {/* Clipped Visor Chamber with Twin Optics + Expressive Upper/Lower Eyelids */}
                    <g clipPath={`url(#${uid}-visor-clip)`}>
                      <g ref={botEyesRef}>
                        <circle cx="-5.8" cy="-78" r="4.2" fill="#E63216" fillOpacity="0.34" />
                        <circle cx="-5.8" cy="-78" r="2.45" fill="#FF4A2B" />
                        <circle cx="-6.5" cy="-78.8" r="0.85" fill="#FFFFFF" />

                        <circle cx="5.8" cy="-78" r="4.2" fill="#E63216" fillOpacity="0.34" />
                        <circle cx="5.8" cy="-78" r="2.45" fill="#FF4A2B" />
                        <circle cx="5.1" cy="-78.8" r="0.85" fill="#FFFFFF" />
                      </g>

                      {/* Expressive Upper Eyelids (Independent Left/Right for Skeptical Brow, Squint & Organic Blinks) */}
                      <rect ref={topLidLRef} x="-16" y="-85" width="16" height="0.5" fill="#040406" />
                      <rect ref={topLidRRef} x="0" y="-85" width="16" height="0.5" fill="#040406" />

                      {/* Expressive Lower Eyelid (Rises into Warm Human Smile Squint on Wave/Salute) */}
                      <rect ref={botLidRef} x="-16" y="-71" width="32" height="0" fill="#040406" />
                    </g>

                    {/* Illuminated Bot Voice / Mouth Signal Grille (Pulses on every new speech line) */}
                    <g key={`voice-${concierge.nonce}`} transform="translate(0, -68.2)">
                      <rect x="-5.5" y="-1.4" width="2.2" height="2.6" rx="0.5" fill={concierge.message ? "#FF5C3D" : "#4A5060"} className={concierge.message ? "concierge-voice-bar" : undefined} />
                      <rect x="-1.1" y="-1.8" width="2.2" height="3.4" rx="0.5" fill={concierge.message ? "#FFFFFF" : "#687085"} className={concierge.message ? "concierge-voice-bar" : undefined} />
                      <rect x="3.3" y="-1.4" width="2.2" height="2.6" rx="0.5" fill={concierge.message ? "#FF5C3D" : "#4A5060"} className={concierge.message ? "concierge-voice-bar" : undefined} />
                    </g>

                    <path
                      d="M -8.5 -94.5 Q 0 -97.5 8.5 -94.5"
                      fill="none"
                      stroke="rgba(255,255,255,0.62)"
                      strokeWidth="1.05"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
              </g>
            </g>
          </g>

          {/* === LAYER 4 (MOBILE ONLY): GLASS LIFT FOREGROUND SLIDING DOORS (Renders In Front of Bot) === */}
          {isMobile && (
            <g
              ref={liftFrontRef}
              transform={`translate(${MOB_LIFT_X}, ${MOB_DECK_Y})`}
              className="pointer-events-none"
            >
              {/* Left Sliding Frosted Glass Door */}
              <rect
                ref={liftLeftDoorRef}
                x="-24"
                y="-102"
                width="0"
                height="101"
                fill="rgba(220, 232, 248, 0.16)"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="0.9"
              />
              {/* Right Sliding Frosted Glass Door */}
              <rect
                ref={liftRightDoorRef}
                x="24"
                y="-102"
                width="0"
                height="101"
                fill="rgba(220, 232, 248, 0.16)"
                stroke="rgba(255, 255, 255, 0.45)"
                strokeWidth="0.9"
              />
              {/* Crisp Outer Cabin Corner Frame Pillars */}
              <line x1="-24" y1="-102" x2="-24" y2="-1" stroke="rgba(255,255,255,0.34)" strokeWidth="1.2" />
              <line x1="24" y1="-102" x2="24" y2="-1" stroke="rgba(255,255,255,0.34)" strokeWidth="1.2" />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
}
