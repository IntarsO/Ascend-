export interface DailyPlan {
  affirmation: string;
  focusTip: string;
  tasks: Array<{
    id: string;
    text: string;
    completed: boolean;
  }>;
}

export interface CBTAnalysis {
  distortion: string;
  reframe: string;
}

export interface MicroStep {
  id: string;
  text: string;
  completed: boolean;
}

export enum FocusArea {
  PROCRASTINATION = 'Procrastination',
  EMOTIONAL_EATING = 'Emotional Eating',
  SLEEP = 'Sleep Optimization',
  CONFIDENCE = 'Self Confidence',
  GENERAL = 'General Growth'
}

export interface UserProfile {
  name: string;
  focusArea: FocusArea;
  stressLevel: number; // 1-10
  specificGoal: string; // e.g., "Finish my thesis"
  primaryChallenge: string; // e.g., "Social media distraction"
  motivationSource: string; // e.g., "My family"
}

export interface UserState {
  hasAccess: boolean;
  profile: UserProfile;
}