import { ProgressState, StepProgress } from './types';

const STORAGE_KEY = 'journey-progress';

// Safe localStorage access for SSR
const isBrowser = typeof window !== 'undefined';

export function getProgress(): ProgressState {
  if (!isBrowser) {
    return getDefaultProgress();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return getDefaultProgress();
    }
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading progress:', error);
    return getDefaultProgress();
  }
}

export function saveProgress(progress: ProgressState): void {
  if (!isBrowser) return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving progress:', error);
  }
}

export function getDefaultProgress(): ProgressState {
  return {
    steps: {},
    currentStep: 1,
  };
}

export function updateStepProgress(
  stepId: number,
  updates: Partial<StepProgress>
): ProgressState {
  const currentProgress = getProgress();
  
  const existingStepProgress = currentProgress.steps[stepId] || {
    stepId,
    completed: false,
    checklistProgress: {},
    lastUpdated: new Date().toISOString(),
  };

  const stepProgress: StepProgress = {
    ...existingStepProgress,
    ...updates,
    lastUpdated: new Date().toISOString(),
  };

  const newProgress: ProgressState = {
    ...currentProgress,
    steps: {
      ...currentProgress.steps,
      [stepId]: stepProgress,
    },
  };

  saveProgress(newProgress);
  return newProgress;
}

export function toggleChecklistItem(
  stepId: number,
  checklistItemId: string
): ProgressState {
  const currentProgress = getProgress();
  const stepProgress = currentProgress.steps[stepId] || {
    stepId,
    completed: false,
    checklistProgress: {},
    lastUpdated: new Date().toISOString(),
  };

  const currentValue = stepProgress.checklistProgress[checklistItemId] || false;
  
  return updateStepProgress(stepId, {
    checklistProgress: {
      ...stepProgress.checklistProgress,
      [checklistItemId]: !currentValue,
    },
  });
}

export function markStepComplete(stepId: number): ProgressState {
  const currentProgress = getProgress();
  
  const newProgress = updateStepProgress(stepId, {
    completed: true,
  });

  // Advance current step if this was the current step
  if (currentProgress.currentStep === stepId) {
    newProgress.currentStep = stepId + 1;
    saveProgress(newProgress);
  }

  return newProgress;
}

export function markStepIncomplete(stepId: number): ProgressState {
  return updateStepProgress(stepId, {
    completed: false,
  });
}

export function getStepStatus(
  stepId: number,
  progress: ProgressState
): 'locked' | 'current' | 'completed' {
  const stepProgress = progress.steps[stepId];
  
  if (stepProgress?.completed) {
    return 'completed';
  }
  
  if (stepId <= progress.currentStep) {
    return 'current';
  }
  
  return 'locked';
}

export function resetProgress(): void {
  if (!isBrowser) return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error resetting progress:', error);
  }
}
