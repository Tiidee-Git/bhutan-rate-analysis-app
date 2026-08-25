/**
 * Zustand Store for Application State Management
 * Handles rate configuration, selections, and global state
 */

import { create } from 'zustand';
import {
  AppState,
  Dzongkhag,
  BSRVersion,
  RateMode,
  BasicRates,
  LabourRates,
  MachineryRates,
  RateConfig,
  MarketRateOverride,
  BSRItem,
  CustomItem,
} from '@/types';

// Default values
const DEFAULT_BASIC_RATES: BasicRates = {
  cement: 430,
  sand: 1100,
  aggregate: 1200,
  tmtSteel: 65,
  aacBlock: 25,
  cgiSheet: 280,
};

const DEFAULT_LABOUR_RATES: LabourRates = {
  'Category1': 650,
  'Category2': 600,
  'Category3': 550,
  'Category4': 500,
  'Category5': 450,
  'Category6': 400,
};

const DEFAULT_MACHINERY_RATES: MachineryRates = {
  concreteMixer: 180,
  vibrator: 150,
  rollerCompactor: 2500,
  excavator: 3000,
};

const DEFAULT_RATE_CONFIG: RateConfig = {
  overheadProfit: 10,
  toolsPlantWastage: 5,
  waterCharges: 1,
  includeGST: true,
  gstRate: 5,
};

interface StoreState extends AppState {
  // Actions
  setDzongkhag: (dzongkhag: Dzongkhag) => void;
  setBSRVersion: (version: BSRVersion) => void;
  setRateMode: (mode: RateMode) => void;
  updateRateConfig: (config: Partial<RateConfig>) => void;
  updateBasicRates: (rates: Partial<BasicRates>) => void;
  updateLabourRates: (rates: Partial<LabourRates>) => void;
  updateMachineryRates: (rates: Partial<MachineryRates>) => void;
  addMarketOverride: (override: MarketRateOverride) => void;
  removeMarketOverride: (index: number) => void;
  clearMarketOverrides: () => void;
  selectItems: (items: BSRItem[]) => void;
  addSelectedItem: (item: BSRItem) => void;
  removeSelectedItem: (code: string) => void;
  addCustomItem: (item: CustomItem) => void;
  removeCustomItem: (id: string) => void;
  resetToDefaults: () => void;
}

export const useRateStore = create<StoreState>((set) => ({
  // Initial state
  selectedDzongkhag: 'Thimphu',
  selectedBSRVersion: '2026',
  rateMode: 'bsr',
  rateConfig: DEFAULT_RATE_CONFIG,
  basicRates: DEFAULT_BASIC_RATES,
  labourRates: DEFAULT_LABOUR_RATES,
  machineryRates: DEFAULT_MACHINERY_RATES,
  marketOverrides: [],
  selectedItems: [],
  customItems: [],

  // Actions
  setDzongkhag: (dzongkhag: Dzongkhag) =>
    set({ selectedDzongkhag: dzongkhag }),

  setBSRVersion: (version: BSRVersion) =>
    set({ selectedBSRVersion: version }),

  setRateMode: (mode: RateMode) =>
    set({ rateMode: mode }),

  updateRateConfig: (config: Partial<RateConfig>) =>
    set((state) => ({
      rateConfig: { ...state.rateConfig, ...config },
    })),

  updateBasicRates: (rates: Partial<BasicRates>) =>
    set((state) => ({
      basicRates: { ...state.basicRates, ...rates },
    })),

  updateLabourRates: (rates: Partial<LabourRates>) =>
    set((state) => ({
      labourRates: { ...state.labourRates, ...rates },
    })),

  updateMachineryRates: (rates: Partial<MachineryRates>) =>
    set((state) => ({
      machineryRates: { ...state.machineryRates, ...rates },
    })),

  addMarketOverride: (override: MarketRateOverride) =>
    set((state) => ({
      marketOverrides: [...state.marketOverrides, override],
    })),

  removeMarketOverride: (index: number) =>
    set((state) => ({
      marketOverrides: state.marketOverrides.filter((_, i) => i !== index),
    })),

  clearMarketOverrides: () =>
    set({ marketOverrides: [] }),

  selectItems: (items: BSRItem[]) =>
    set({ selectedItems: items }),

  addSelectedItem: (item: BSRItem) =>
    set((state) => ({
      selectedItems: [...state.selectedItems, item],
    })),

  removeSelectedItem: (code: string) =>
    set((state) => ({
      selectedItems: state.selectedItems.filter((item) => item.code !== code),
    })),

  addCustomItem: (item: CustomItem) =>
    set((state) => ({
      customItems: [...state.customItems, item],
    })),

  removeCustomItem: (id: string) =>
    set((state) => ({
      customItems: state.customItems.filter((item) => item.id !== id),
    })),

  resetToDefaults: () =>
    set({
      selectedDzongkhag: 'Thimphu',
      selectedBSRVersion: '2026',
      rateMode: 'bsr',
      rateConfig: DEFAULT_RATE_CONFIG,
      basicRates: DEFAULT_BASIC_RATES,
      labourRates: DEFAULT_LABOUR_RATES,
      machineryRates: DEFAULT_MACHINERY_RATES,
      marketOverrides: [],
      selectedItems: [],
      customItems: [],
    }),
}));
