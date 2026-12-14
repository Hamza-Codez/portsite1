/**
 * Contract: Case Study Exhibition Page
 * Location: specs/006-project-case-studies/contracts/case-study-contract.ts
 */

import { ProjectCaseStudy } from "@/lib/case-studies";

export interface CaseStudyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export interface CaseStudyHeaderProps {
  study: ProjectCaseStudy;
}

export interface CaseStudySectionProps {
  index: string;      // '01', '02', ..., '07'
  title: string;      // 'The Brief', 'The Objective', etc.
  latinTitle?: string;// Scholarly subtitle
  children: React.ReactNode;
}

export interface ArchitectureDiagramProps {
  nodes: readonly {
    name: string;
    role: string;
    tech: string;
  }[];
  dataFlowDescription: string;
}

export interface AdjacentProjectNavProps {
  previousStudy?: ProjectCaseStudy;
  nextStudy?: ProjectCaseStudy;
}

