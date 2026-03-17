export type SkinType = 'oily' | 'dry' | 'combination' | 'normal';

export type SkinConcern =
  | 'acne-pores'
  | 'pigmentation'
  | 'dryness-flaking'
  | 'oiliness-shine'
  | 'sun-damage'
  | 'dullness'
  | 'fine-lines'
  | 'sensitivity';

export type Climate = 'humid' | 'dry' | 'moderate';
export type DailyRoutine = 'minimal' | 'moderate' | 'full-glam';
export type SunExposure = 'high' | 'medium' | 'low';

export type CoverageLevel = 'light' | 'medium' | 'full';
export type FinishType = 'matte' | 'dewy' | 'natural';
export type BudgetRange = 'budget' | 'mid' | 'premium';

export interface LifestyleSelection {
  climate: Climate | null;
  routine: DailyRoutine | null;
  sunExposure: SunExposure | null;
}

export interface PreferenceSelection {
  coverage: CoverageLevel | null;
  finish: FinishType | null;
  budget: BudgetRange | null;
}

export interface UserProfile {
  skinType: SkinType | null;
  concerns: SkinConcern[];
  lifestyle: LifestyleSelection;
  preferences: PreferenceSelection;
}

export type RoutineCategory = 'prep' | 'base' | 'set' | 'lips';

export interface SkinAdvisorProduct {
  id: string;
  name: string;
  price: number;
  productUrl: string;
  routineCategory: RoutineCategory;
  coverageLevels: CoverageLevel[];
  finishTypes: FinishType[];
  bestForSkinTypes: SkinType[];
  addressesConcerns: SkinConcern[];
  climateBoost: Climate[];
  routineComplexity: DailyRoutine[];
  description: string;
  whyText: Partial<Record<SkinConcern, string>>;
}

export interface ProductRecommendation {
  product: SkinAdvisorProduct;
  score: number;
  reason: string;
}

export interface RoutineStep {
  category: RoutineCategory;
  label: string;
  icon: string;
  recommendations: ProductRecommendation[];
}

export interface RoutineResult {
  steps: RoutineStep[];
  totalCost: number;
  skinTips: string[];
}
