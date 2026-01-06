export interface JourneyStep {
  id: number;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  whyItMatters: string;
  researchBasis: string;
  checklist: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
}

export interface StepProgress {
  stepId: number;
  completed: boolean;
  checklistProgress: Record<string, boolean>;
  lastUpdated: string;
}

export interface ProgressState {
  steps: Record<number, StepProgress>;
  currentStep: number;
}

export type StepStatus = 'locked' | 'current' | 'completed';
