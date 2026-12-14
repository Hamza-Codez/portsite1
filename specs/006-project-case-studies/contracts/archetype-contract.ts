/**
 * Contract: Presentation Archetypes
 * Location: specs/006-project-case-studies/contracts/archetype-contract.ts
 */

import { PresentationArchetype, ProjectCaseStudy } from "@/lib/case-studies";

export interface ProjectExhibitCardProps {
  study: ProjectCaseStudy;
  archetype?: PresentationArchetype;
  className?: string;
}

export interface GalleryFilterProps {
  categories: readonly string[];
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  counts: Record<string, number>;
}

