/**
 * Contract: Theatrical Scene Presentation Layer
 * Location: specs/005-theatrical-stage-scenes/contracts/scene-contract.ts
 */

import { ReactNode } from "react";
import { ChapterId } from "@/lib/chapters";

export interface TheatricalSceneProps {
  /** Stable DOM ID matching ChapterId in lib/chapters.ts */
  id: ChapterId;
  /** Scene designation (e.g., 'SCENE II') */
  sceneNumber: string;
  /** Roman numeral (e.g., 'II') */
  roman: string;
  /** Primary scene title (e.g., 'The Manifesto') */
  title: string;
  /** Concise thematic subtitle */
  subtitle: string;
  /** Children nodes comprising the scene's focal point and narrative body */
  children: ReactNode;
  /** Optional class overrides for outer architectural framing */
  className?: string;
}

export interface ManifestoPillarContract {
  roman: "I" | "II" | "III";
  title: string;
  latinAphorism: string;
  thesis: string;
  elaboration: string;
  practicalApplication: string;
}

export interface CapabilityDisciplineContract {
  id: string;
  title: string;
  description: string;
  competencies: readonly string[];
  tools: readonly string[];
}

export interface JourneyMilestoneContract {
  period: string;
  title: string;
  place: string;
  description: string;
  scientificTakeaway?: string;
}

