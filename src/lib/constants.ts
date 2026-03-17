import type { SkinType, SkinConcern, Climate, DailyRoutine, SunExposure, CoverageLevel, FinishType, BudgetRange, RoutineCategory } from '@/data/types';

export const SKIN_TYPE_INFO: Record<SkinType, { label: string; icon: string; description: string }> = {
  oily: { label: 'Oily', icon: '💧', description: 'Shiny T-zone, enlarged pores, prone to breakouts' },
  dry: { label: 'Dry', icon: '🏜️', description: 'Tight feeling, flaky patches, fine lines visible' },
  combination: { label: 'Combination', icon: '⚖️', description: 'Oily T-zone but dry cheeks' },
  normal: { label: 'Normal', icon: '✨', description: 'Balanced, minimal issues, even texture' },
};

export const CONCERN_INFO: Record<SkinConcern, { label: string; icon: string }> = {
  'acne-pores': { label: 'Acne & Pores', icon: '🔴' },
  'pigmentation': { label: 'Pigmentation', icon: '🟤' },
  'dryness-flaking': { label: 'Dryness', icon: '🌵' },
  'oiliness-shine': { label: 'Oiliness', icon: '✦' },
  'sun-damage': { label: 'Sun Damage', icon: '☀️' },
  'dullness': { label: 'Dullness', icon: '😶' },
  'fine-lines': { label: 'Fine Lines', icon: '〰️' },
  'sensitivity': { label: 'Sensitivity', icon: '🩹' },
};

export const CLIMATE_INFO: Record<Climate, { label: string; icon: string }> = {
  humid: { label: 'Humid', icon: '🌊' },
  dry: { label: 'Dry', icon: '🏜️' },
  moderate: { label: 'Moderate', icon: '🌤️' },
};

export const ROUTINE_INFO: Record<DailyRoutine, { label: string; description: string }> = {
  minimal: { label: 'Minimal', description: '2-3 products, quick & easy' },
  moderate: { label: 'Moderate', description: '4-5 products, balanced routine' },
  'full-glam': { label: 'Full Glam', description: '6+ products, complete look' },
};

export const SUN_EXPOSURE_INFO: Record<SunExposure, { label: string }> = {
  high: { label: 'High' },
  medium: { label: 'Medium' },
  low: { label: 'Low' },
};

export const COVERAGE_INFO: Record<CoverageLevel, { label: string }> = {
  light: { label: 'Light' },
  medium: { label: 'Medium' },
  full: { label: 'Full' },
};

export const FINISH_INFO: Record<FinishType, { label: string }> = {
  matte: { label: 'Matte' },
  dewy: { label: 'Dewy' },
  natural: { label: 'Natural' },
};

export const BUDGET_INFO: Record<BudgetRange, { label: string; max: number | null }> = {
  budget: { label: 'Under ₹600', max: 599 },
  mid: { label: 'Under ₹850', max: 849 },
  premium: { label: 'No limit', max: null },
};

export const ROUTINE_CATEGORY_INFO: Record<RoutineCategory, { label: string; icon: string }> = {
  prep: { label: 'Prep', icon: '🧴' },
  base: { label: 'Base', icon: '🎨' },
  set: { label: 'Set', icon: '✅' },
  lips: { label: 'Lips', icon: '💋' },
};
