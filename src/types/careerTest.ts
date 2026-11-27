export type AxisKey = 'EI' | 'SN' | 'FT' | 'JP';

export type TraitLetter = 'E' | 'I' | 'S' | 'N' | 'F' | 'T' | 'J' | 'P';

export type ArchetypeFamily =
  | 'community_care'
  | 'culture_mentor'
  | 'craft_artisan'
  | 'system_advisor';

export type JobProgramCategory =
  | '공익활동형'
  | '역량활용형'
  | '공동체사업단'
  | '취업알선형';

export interface QuizQuestion {
  id: number;
  axis: AxisKey;
  axisLabel: string;
  prompt: string;
  optionA: {
    trait: TraitLetter;
    title: string;
    detail: string;
  };
  optionB: {
    trait: TraitLetter;
    title: string;
    detail: string;
  };
  /** Slight tie-breaker weight on core anchor questions */
  weight: number;
}

export type AnswerChoice = 'strongA' | 'leanA' | 'leanB' | 'strongB';

export interface QuizAnswer {
  questionId: number;
  choice: AnswerChoice;
}

export interface RecommendedJob {
  title: string;
  programType: JobProgramCategory;
  scheduleHint: string;
  description: string;
  tip: string;
}

export interface SeniorArchetype {
  code: string;
  title: string;
  subtitle: string;
  family: ArchetypeFamily;
  familyLabel: string;
  image: string;
  summary: string;
  strengths: [string, string, string];
  workStyle: string;
  caution: string;
  recommendedJobs: [RecommendedJob, RecommendedJob, RecommendedJob];
  bestMatch: {
    code: string;
    reason: string;
  };
  growthMatch: {
    code: string;
    reason: string;
  };
}

export interface AxisScoreDetail {
  axis: AxisKey;
  leftTrait: TraitLetter;
  rightTrait: TraitLetter;
  leftLabel: string;
  rightLabel: string;
  leftPercent: number;
  rightPercent: number;
  winner: TraitLetter;
}

export interface TestResult {
  code: string;
  axes: AxisScoreDetail[];
  completedAt: string;
}

export interface JobProgramInfo {
  id: JobProgramCategory;
  officialName: string;
  shortName: string;
  targetAge: string;
  hoursHint: string;
  summary: string;
  examples: string[];
  whereToApply: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
