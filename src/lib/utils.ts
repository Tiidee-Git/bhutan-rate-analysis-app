/**
 * Utility functions for formatting and calculations
 */

import { DetailedRateBreakdown } from '@/types';

/**
 * Format currency to Bhutanese Ngultrum (Nu.)
 */
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
    .format(value)
    .replace('₹', 'Nu.');
};

/**
 * Format percentage
 */
export const formatPercentage = (value: number): string => {
  return `${value.toFixed(2)}%`;
};

/**
 * Calculate percentage of a total
 */
export const calculatePercentage = (value: number, total: number): number => {
  return total === 0 ? 0 : (value / total) * 100;
};

/**
 * Calculate variance between two values
 */
export const calculateVariance = (current: number, baseline: number): number => {
  return baseline === 0 ? 0 : ((current - baseline) / baseline) * 100;
};

/**
 * Get breakdown percentages
 */
export const getBreakdownPercentages = (breakdown: DetailedRateBreakdown) => {
  const total = breakdown.subtotal;
  return {
    material: calculatePercentage(breakdown.materialCost, total),
    labour: calculatePercentage(breakdown.labourCost, total),
    machinery: calculatePercentage(breakdown.machineryCost, total),
  };
};

/**
 * Round to 2 decimal places
 */
export const roundToTwo = (value: number): number => {
  return Math.round(value * 100) / 100;
};

/**
 * Get variance status (positive or negative)
 */
export const getVarianceStatus = (variance: number): 'positive' | 'negative' | 'neutral' => {
  if (variance > 1) return 'positive';
  if (variance < -1) return 'negative';
  return 'neutral';
};
