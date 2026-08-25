/**
 * Bhutan Schedule of Rates (BSR) Database - Sample Data
 * Pre-populated with major construction items and their coefficients
 */

import { BSRItem, ItemCategory } from './index';

// Sample BSR Items Database
export const BSR_ITEMS_DATABASE: BSRItem[] = [
  // Concrete Work
  {
    code: 'RC0001',
    description: 'Plain RCC 1:2:4, M20 grade per cu.m',
    unit: 'cu.m',
    category: 'concrete' as ItemCategory,
    materials: [
      { materialCode: 'CEM001', materialName: 'Cement', quantity: 6.5, unit: 'bag' },
      { materialCode: 'SND001', materialName: 'Sand (Fine Aggregate)', quantity: 0.58, unit: 'cu.m' },
      { materialCode: 'AGG001', materialName: 'Crushed Stone Aggregate', quantity: 1.16, unit: 'cu.m' },
      { materialCode: 'WTR001', materialName: 'Water', quantity: 150, unit: 'litres' },
    ],
    labour: [
      { category: 'Category1', manDays: 0.4 },  // Mason
      { category: 'Category5', manDays: 0.8 },  // Helper
    ],
    machinery: [
      { machineryCode: 'MIX001', machineryName: 'Concrete Mixer', hours: 2.0 },
      { machineryCode: 'VIB001', machineryName: 'Vibrator', hours: 1.5 },
    ],
    bsrVersions: {
      '2022': { baseRate: 8500 },
      '2024': { baseRate: 9200 },
      '2026': { baseRate: 9800 },
    },
  },
  {
    code: 'RC0002',
    description: 'Plain RCC 1:1.5:3, M25 grade per cu.m',
    unit: 'cu.m',
    category: 'concrete' as ItemCategory,
    materials: [
      { materialCode: 'CEM001', materialName: 'Cement', quantity: 8.0, unit: 'bag' },
      { materialCode: 'SND001', materialName: 'Sand', quantity: 0.53, unit: 'cu.m' },
      { materialCode: 'AGG001', materialName: 'Aggregate', quantity: 1.06, unit: 'cu.m' },
    ],
    labour: [
      { category: 'Category1', manDays: 0.45 },
      { category: 'Category5', manDays: 0.9 },
    ],
    machinery: [
      { machineryCode: 'MIX001', machineryName: 'Concrete Mixer', hours: 2.5 },
      { machineryCode: 'VIB001', machineryName: 'Vibrator', hours: 2.0 },
    ],
    bsrVersions: {
      '2022': { baseRate: 9500 },
      '2024': { baseRate: 10200 },
      '2026': { baseRate: 10900 },
    },
  },
  // Masonry Work
  {
    code: 'MS0001',
    description: 'Brickwork in 1:6 cement mortar per cu.m',
    unit: 'cu.m',
    category: 'masonry' as ItemCategory,
    materials: [
      { materialCode: 'BRK001', materialName: 'Bricks', quantity: 500, unit: 'piece' },
      { materialCode: 'CEM001', materialName: 'Cement', quantity: 2.0, unit: 'bag' },
      { materialCode: 'SND001', materialName: 'Sand', quantity: 0.35, unit: 'cu.m' },
    ],
    labour: [
      { category: 'Category1', manDays: 2.0 },  // Mason
      { category: 'Category5', manDays: 2.0 },  // Helper
    ],
    machinery: [],
    bsrVersions: {
      '2022': { baseRate: 6500 },
      '2024': { baseRate: 7100 },
      '2026': { baseRate: 7600 },
    },
  },
  {
    code: 'MS0002',
    description: 'AAC Block Masonry per cu.m',
    unit: 'cu.m',
    category: 'masonry' as ItemCategory,
    materials: [
      { materialCode: 'AAC001', materialName: 'AAC Blocks', quantity: 95, unit: 'piece' },
      { materialCode: 'CEM001', materialName: 'Cement', quantity: 1.2, unit: 'bag' },
      { materialCode: 'SND001', materialName: 'Sand', quantity: 0.15, unit: 'cu.m' },
    ],
    labour: [
      { category: 'Category1', manDays: 1.5 },
      { category: 'Category5', manDays: 1.5 },
    ],
    machinery: [],
    bsrVersions: {
      '2022': { baseRate: 5800 },
      '2024': { baseRate: 6400 },
      '2026': { baseRate: 7000 },
    },
  },
  // Earthwork & Excavation
  {
    code: 'EW0001',
    description: 'Excavation in foundation trenches per cu.m',
    unit: 'cu.m',
    category: 'earthwork' as ItemCategory,
    materials: [],
    labour: [
      { category: 'Category5', manDays: 0.5 },
      { category: 'Category6', manDays: 0.5 },
    ],
    machinery: [
      { machineryCode: 'EXC001', machineryName: 'Excavator', hours: 0.25 },
    ],
    bsrVersions: {
      '2022': { baseRate: 450 },
      '2024': { baseRate: 520 },
      '2026': { baseRate: 600 },
    },
  },
  // Steel Reinforcement
  {
    code: 'ST0001',
    description: 'TMT FE-500 Steel Bar 12mm, cut, bend & lay per kg',
    unit: 'kg',
    category: 'steel' as ItemCategory,
    materials: [
      { materialCode: 'STL001', materialName: 'TMT Steel Bar (FE-500)', quantity: 1.05, unit: 'kg' },
    ],
    labour: [
      { category: 'Category2', manDays: 0.015 },  // Skilled Semi
    ],
    machinery: [],
    bsrVersions: {
      '2022': { baseRate: 95 },
      '2024': { baseRate: 110 },
      '2026': { baseRate: 125 },
    },
  },
  // Roofing
  {
    code: 'RF0001',
    description: '24 gauge CGI sheet roofing per sq.m',
    unit: 'sq.m',
    category: 'roofing' as ItemCategory,
    materials: [
      { materialCode: 'CGI001', materialName: '24 gauge CGI Sheet', quantity: 1.1, unit: 'sq.m' },
      { materialCode: 'RVT001', materialName: 'Rivets/Fasteners', quantity: 50, unit: 'piece' },
    ],
    labour: [
      { category: 'Category1', manDays: 0.08 },
      { category: 'Category5', manDays: 0.08 },
    ],
    machinery: [],
    bsrVersions: {
      '2022': { baseRate: 1200 },
      '2024': { baseRate: 1350 },
      '2026': { baseRate: 1500 },
    },
  },
  // Plastering
  {
    code: 'PL0001',
    description: '12mm cement plaster 1:4 per sq.m',
    unit: 'sq.m',
    category: 'plastering' as ItemCategory,
    materials: [
      { materialCode: 'CEM001', materialName: 'Cement', quantity: 0.08, unit: 'bag' },
      { materialCode: 'SND001', materialName: 'Sand', quantity: 0.015, unit: 'cu.m' },
    ],
    labour: [
      { category: 'Category1', manDays: 0.15 },
      { category: 'Category5', manDays: 0.15 },
    ],
    machinery: [],
    bsrVersions: {
      '2022': { baseRate: 280 },
      '2024': { baseRate: 320 },
      '2026': { baseRate: 350 },
    },
  },
];

// Helper function to get BSR item by code
export function getBSRItemByCode(code: string): BSRItem | undefined {
  return BSR_ITEMS_DATABASE.find(item => item.code === code);
}

// Helper function to search BSR items by description
export function searchBSRItems(query: string): BSRItem[] {
  const lowerQuery = query.toLowerCase();
  return BSR_ITEMS_DATABASE.filter(item =>
    item.code.toLowerCase().includes(lowerQuery) ||
    item.description.toLowerCase().includes(lowerQuery)
  );
}

// Helper function to get items by category
export function getBSRItemsByCategory(category: ItemCategory): BSRItem[] {
  return BSR_ITEMS_DATABASE.filter(item => item.category === category);
}
