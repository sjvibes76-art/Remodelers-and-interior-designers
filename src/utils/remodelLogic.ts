export type RoomType = 'kitchen' | 'bathroom' | 'whole-home' | 'basement' | 'addition';
export type FinishLevel = 'essential' | 'signature' | 'bespoke';
export type DesignStyleId =
  | 'Modern'
  | 'Traditional'
  | 'Farmhouse'
  | 'Scandinavian'
  | 'Transitional'
  | 'Coastal';

export interface CostEstimateInput {
  roomType: RoomType;
  sqft: number;
  finishLevel: FinishLevel;
}

export interface CostEstimateResult {
  minCost: number;
  maxCost: number;
  timelineWeeksMin: number;
  timelineWeeksMax: number;
  costPerSqFtMin: number;
  costPerSqFtMax: number;
}

const ROOM_RATES: Record<RoomType, { base: number; perSqFt: number; weeks: [number, number] }> = {
  kitchen: { base: 24000, perSqFt: 165, weeks: [7, 12] },
  bathroom: { base: 12000, perSqFt: 195, weeks: [4, 8] },
  'whole-home': { base: 55000, perSqFt: 125, weeks: [14, 26] },
  basement: { base: 28000, perSqFt: 95, weeks: [8, 14] },
  addition: { base: 45000, perSqFt: 245, weeks: [12, 22] },
};

const FINISH_MULTIPLIER: Record<FinishLevel, number> = {
  essential: 1.0,
  signature: 1.38,
  bespoke: 1.85,
};

export function estimateRemodelCost(input: CostEstimateInput): CostEstimateResult {
  const safeSqft = Math.max(40, Math.min(5000, Math.round(input.sqft)));
  const rate = ROOM_RATES[input.roomType];
  const multiplier = FINISH_MULTIPLIER[input.finishLevel];

  const midpoint = (rate.base + safeSqft * rate.perSqFt) * multiplier;
  const minCost = Math.round((midpoint * 0.9) / 500) * 500;
  const maxCost = Math.round((midpoint * 1.12) / 500) * 500;

  const sizeFactor = safeSqft > 300 ? 2 : 0;
  const finishWeeks = input.finishLevel === 'bespoke' ? 3 : input.finishLevel === 'signature' ? 1 : 0;

  return {
    minCost,
    maxCost,
    timelineWeeksMin: rate.weeks[0] + finishWeeks,
    timelineWeeksMax: rate.weeks[1] + finishWeeks + sizeFactor,
    costPerSqFtMin: Math.round(minCost / safeSqft),
    costPerSqFtMax: Math.round(maxCost / safeSqft),
  };
}

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function validateZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip.trim());
}

export function calculateStyleQuizResult(answers: DesignStyleId[]): {
  primaryStyle: DesignStyleId;
  counts: Record<DesignStyleId, number>;
} {
  const counts: Record<DesignStyleId, number> = {
    Modern: 0,
    Traditional: 0,
    Farmhouse: 0,
    Scandinavian: 0,
    Transitional: 0,
    Coastal: 0,
  };

  for (const style of answers) {
    if (style in counts) {
      counts[style] += 1;
    }
  }

  let primaryStyle: DesignStyleId = 'Transitional';
  let bestScore = -1;
  const order: DesignStyleId[] = [
    'Transitional',
    'Modern',
    'Traditional',
    'Farmhouse',
    'Scandinavian',
    'Coastal',
  ];

  for (const style of order) {
    if (counts[style] > bestScore) {
      bestScore = counts[style];
      primaryStyle = style;
    }
  }

  return { primaryStyle, counts };
}

export interface FilterableGalleryItem {
  id: string;
  category: string;
}

export function filterGalleryItems<T extends FilterableGalleryItem>(
  items: T[],
  category: string,
  favoritesOnly: boolean,
  favoriteIds: string[]
): T[] {
  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesFavorite = !favoritesOnly || favoriteIds.includes(item.id);
    return matchesCategory && matchesFavorite;
  });
}
