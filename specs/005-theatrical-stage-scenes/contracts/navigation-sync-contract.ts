/**
 * Contract: Living Chapter Synchronization
 * Location: specs/005-theatrical-stage-scenes/contracts/navigation-sync-contract.ts
 */

export type TheatricalChapterId =
  | "home"          // Scene I: The Prologue
  | "manifesto"     // Scene II: The Manifesto
  | "projects"      // Scene III: The Gallery of Works
  | "capabilities"  // Scene IV: The Workshop of Capabilities
  | "journey"       // Scene V: The Journey
  | "credentials"   // Scene VI: The Credential Chamber
  | "contact";      // Scene VII: The Epilogue

export interface TheatricalChapterContract {
  id: TheatricalChapterId;
  number: string;
  roman: string;
  title: string;
  subtitle: string;
  anchorHref: string;
}

export const CANONICAL_SCENES_COUNT = 7;

