export interface DailyPlan {
  affirmation: string;
  focusTip: string;
  tasks: Array<{
    id: string;
    text: string;
    completed: boolean;
  }>;
}

export enum FocusArea {
  PROCRASTINATION = 'Procrastination',
  EMOTIONAL_EATING = 'Emotional Eating',
  SLEEP = 'Sleep Optimization',
  CONFIDENCE = 'Self Confidence',
  GENERAL = 'General Growth'
}

export interface UserState {
  hasAccess: boolean;
  name: string;
  focusArea: FocusArea;
}
