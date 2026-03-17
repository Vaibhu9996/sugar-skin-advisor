import type {
  UserProfile, SkinAdvisorProduct, ProductRecommendation,
  RoutineStep, RoutineResult, RoutineCategory, BudgetRange,
} from '@/data/types';
import { products } from '@/data/products';
import { CONCERN_TIPS, CLIMATE_TIPS } from '@/data/skin-tips';
import { BUDGET_INFO, ROUTINE_CATEGORY_INFO } from './constants';

function scoreProduct(product: SkinAdvisorProduct, profile: UserProfile): number {
  let score = 0;

  // Skin type match (0-30)
  if (profile.skinType && product.bestForSkinTypes.includes(profile.skinType)) {
    score += 30;
  }

  // Concern match (0-30, +10 per concern)
  for (const concern of profile.concerns) {
    if (product.addressesConcerns.includes(concern)) {
      score += 10;
    }
  }

  // Finish preference (0-15)
  if (profile.preferences.finish && product.finishTypes.includes(profile.preferences.finish)) {
    score += 15;
  } else if (product.finishTypes.includes('natural')) {
    score += 5;
  }

  // Coverage preference (0-10)
  if (profile.preferences.coverage && product.coverageLevels.includes(profile.preferences.coverage)) {
    score += 10;
  }

  // Climate boost (0-10)
  if (profile.lifestyle.climate && product.climateBoost.includes(profile.lifestyle.climate)) {
    score += 10;
  }

  // Routine complexity (0-5)
  if (profile.lifestyle.routine && product.routineComplexity.includes(profile.lifestyle.routine)) {
    score += 5;
  }

  return score;
}

function filterByBudget(prods: SkinAdvisorProduct[], budget: BudgetRange | null): SkinAdvisorProduct[] {
  if (!budget) return prods;
  const max = BUDGET_INFO[budget].max;
  if (max === null) return prods;
  return prods.filter((p) => p.price <= max);
}

function buildReason(product: SkinAdvisorProduct, profile: UserProfile): string {
  const reasons: string[] = [];

  for (const concern of profile.concerns) {
    const why = product.whyText[concern];
    if (why) {
      reasons.push(why);
      break; // One specific reason is enough
    }
  }

  if (reasons.length === 0) {
    const finish = profile.preferences.finish || 'natural';
    const skinType = profile.skinType || 'all skin types';
    reasons.push(`Great ${finish} option for ${skinType} skin.`);
  }

  return reasons.join(' ');
}

const CATEGORY_ORDER: RoutineCategory[] = ['prep', 'base', 'set', 'lips'];

export function getRoutine(profile: UserProfile): RoutineResult {
  const isMinimal = profile.lifestyle.routine === 'minimal';
  const isFullGlam = profile.lifestyle.routine === 'full-glam';

  const scored = products.map((product) => ({
    product,
    score: scoreProduct(product, profile),
  }));

  scored.sort((a, b) => b.score - a.score);

  const steps: RoutineStep[] = [];

  for (const category of CATEGORY_ORDER) {
    const info = ROUTINE_CATEGORY_INFO[category];

    let categoryProducts = scored.filter((s) => s.product.routineCategory === category);

    // Budget filter with fallback
    let filtered = filterByBudget(
      categoryProducts.map((s) => s.product),
      profile.preferences.budget,
    );

    // Fallback: relax budget if no products match
    if (filtered.length === 0) {
      filtered = categoryProducts.map((s) => s.product);
    }

    const filteredScored = filtered.map((p) => ({
      product: p,
      score: scored.find((s) => s.product.id === p.id)!.score,
    }));

    filteredScored.sort((a, b) => b.score - a.score);

    // Minimal: skip set if no strong match, and prep only if sun concern
    if (isMinimal) {
      if (category === 'prep') {
        const hasSunConcern = profile.concerns.some((c) => c === 'sun-damage' || c === 'pigmentation');
        if (!hasSunConcern && filteredScored.length > 0 && filteredScored[0].score < 30) {
          continue;
        }
      }
      if (category === 'set' && filteredScored.length > 0 && filteredScored[0].score < 40) {
        continue;
      }
    }

    // Pick 1-2 products per category
    let maxProducts = 1;
    if (isFullGlam && category === 'base') {
      // Foundation + concealer combo
      const hasFoundation = filteredScored.some(
        (s) => s.product.id !== 'waterproof-concealer',
      );
      const hasConcealer = filteredScored.some(
        (s) => s.product.id === 'waterproof-concealer',
      );
      if (hasFoundation && hasConcealer) maxProducts = 2;
    }

    const recommendations: ProductRecommendation[] = [];
    const usedIds = new Set<string>();

    for (const item of filteredScored) {
      if (recommendations.length >= maxProducts) break;
      if (usedIds.has(item.product.id)) continue;

      // For full-glam base: ensure we get both a foundation and concealer
      if (isFullGlam && category === 'base' && maxProducts === 2) {
        const isConcealer = item.product.id === 'waterproof-concealer';
        const alreadyHasConcealer = recommendations.some(
          (r) => r.product.id === 'waterproof-concealer',
        );
        const alreadyHasFoundation = recommendations.some(
          (r) => r.product.id !== 'waterproof-concealer',
        );
        if (isConcealer && alreadyHasConcealer) continue;
        if (!isConcealer && alreadyHasFoundation) continue;
      }

      usedIds.add(item.product.id);
      recommendations.push({
        product: item.product,
        score: item.score,
        reason: buildReason(item.product, profile),
      });
    }

    if (recommendations.length > 0) {
      steps.push({
        category,
        label: info.label,
        icon: info.icon,
        recommendations,
      });
    }
  }

  // Calculate total cost (top recommendation per step)
  const totalCost = steps.reduce(
    (sum, step) => sum + step.recommendations.reduce((s, r) => s + r.product.price, 0),
    0,
  );

  // Gather tips
  const skinTips: string[] = [];
  for (const concern of profile.concerns) {
    const tips = CONCERN_TIPS[concern];
    if (tips && tips.length > 0) {
      skinTips.push(tips[0]); // First tip per concern
    }
  }
  if (profile.lifestyle.climate) {
    const climateTips = CLIMATE_TIPS[profile.lifestyle.climate];
    if (climateTips && climateTips.length > 0) {
      skinTips.push(climateTips[0]);
    }
  }

  return { steps, totalCost, skinTips };
}
