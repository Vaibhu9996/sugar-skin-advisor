import type { SkinConcern, Climate } from './types';

export const CONCERN_TIPS: Partial<Record<SkinConcern, string[]>> = {
  'acne-pores': [
    'Always apply primer before foundation to prevent makeup from settling into pores.',
    'Remove all makeup thoroughly at night with a double cleanse.',
    'Avoid touching your face after application — clean hands make a big difference.',
  ],
  'pigmentation': [
    'SPF is non-negotiable — even on cloudy days. Layer SPF products for maximum protection.',
    'Niacinamide in your prep step works double duty: fading spots while you wear makeup.',
    'Color-correcting with peach/orange tones can neutralize dark spots before foundation.',
  ],
  'dryness-flaking': [
    'Hydrate your skin for at least 5 minutes before applying any makeup.',
    'Avoid powder-heavy routines — opt for cream and liquid formulas instead.',
    'A hydrating setting mist is better than setting powder for dry skin.',
  ],
  'oiliness-shine': [
    'Blot with oil-absorbing sheets before touch-ups instead of adding more powder.',
    'Set your T-zone with powder but leave cheeks with a natural finish.',
    'A mattifying primer in your oiliest zones can extend your base by hours.',
  ],
  'sun-damage': [
    'Reapply SPF every 2 hours — even over makeup, using a setting mist with SPF.',
    'Your lips need sun protection too — always use an SPF lip product.',
    'Wear SPF daily, not just on sunny days — UV rays penetrate clouds.',
  ],
  'dullness': [
    'An illuminating moisturizer under foundation instantly adds radiance.',
    'Mix a drop of liquid highlighter into your foundation for an all-over glow.',
    'Avoid over-powdering — it can make dull skin look even more flat.',
  ],
  'fine-lines': [
    'Use hydrating, flexible formulas that move with your skin instead of settling into lines.',
    'Apply foundation by pressing and patting rather than dragging across skin.',
    'Peptide-infused products work on fine lines even while you wear them.',
  ],
  'sensitivity': [
    'Patch test new products on your jawline before applying to your full face.',
    'Choose fragrance-free, gentle formulas to minimize irritation risk.',
    'Less is more — a minimal routine reduces the chance of triggering reactions.',
  ],
};

export const CLIMATE_TIPS: Record<Climate, string[]> = {
  humid: [
    'In humidity, waterproof and transferproof formulas are your best friend.',
    'Keep a mattifying compact in your bag for midday touch-ups.',
  ],
  dry: [
    'In dry climates, always layer hydration before makeup to prevent flaking.',
    'A setting mist throughout the day keeps your skin from feeling tight.',
  ],
  moderate: [
    'Moderate climates are forgiving — focus on your specific skin concerns.',
    'Seasonal changes may require swapping between matte and dewy products.',
  ],
};
