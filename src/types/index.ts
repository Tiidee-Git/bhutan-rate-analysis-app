/**
 * Core Types & Interfaces for Bhutan Rate Analysis Application
 * Defines all data structures for rates, coefficients, and calculations
 */

export type Dzongkhag = 
  | 'Thimphu'
  | 'Phuentsholing'
  | 'Gelephu'
  | 'Samdrup Jongkhar'
  | 'Paro'
  | 'Punakha'
  | 'Wangdue'
  | 'Bumthang';

export type BSRVersion = '2022' | '2024' | '2026';

export type RateMode = 'bsr' | 'market' | 'comparison';

export type LabourCategory = 'Category1' | 'Category2' | 'Category3' | 'Category4' | 'Category5' | 'Category6';

export type ItemCategory = 'concrete' | 'masonry' | 'earthwork' | 'steel' | 'roofing' | 'plastering' | 'custom';

// Lead Multipliers for Regional Pricing Variations
export const DZONGKHAG_MULTIPLIERS: Record<Dzongkhag, number> = {
  'Thimphu': 1.0,      // Base location
  'Phuentsholing': 1.08,
  'Gelephu': 1.12,
  'Samdrup Jongkhar': 1.15,
  'Paro': 1.05,
  'Punakha': 1.06,
  'Wangdue': 1.07,
  'Bumthang': 1.10,
};

// Basic Material Rates (Nu. per unit)
export interface BasicRates {
  cement: number;           // Nu./bag
  sand: number;             // Nu./cu.m
  aggregate: number;        // Nu./cu.m
  tmtSteel: number;         // Nu./kg
  aacBlock: number;         // Nu./piece
  cgiSheet: number;         // Nu./sq.m
}

// Labour Rates by Category (Nu./day)
export interface LabourRates {
  'Category1': number;      // Skilled: Mason, Carpenter
  'Category2': number;      // Skilled Semi
  'Category3': number;      // Semi-Skilled
  'Category4': number;      // Apprentice
  'Category5': number;      // Unskilled Helper
  'Category6': number;      // Labourer
}

// Machinery & Plant Rates (Nu./hour or Nu./day)
export interface MachineryRates {
  concreteMixer: number;    // Nu./hour
  vibrator: number;         // Nu./hour
  rollerCompactor: number;  // Nu./day
  excavator: number;        // Nu./day
}

// Resource Coefficient for a construction item
export interface ResourceCoefficient {
  materialCode: string;
  materialName: string;
  quantity: number;         // Consumed per unit
  unit: string;             // e.g., 'bag', 'cu.m', 'kg'
}

// Labour Coefficient
export interface LabourCoefficient {
  category: LabourCategory;
  manDays: number;          // per unit of work
}

// Machinery Coefficient
export interface MachineryCoefficient {
  machineryCode: string;
  machineryName: string;
  hours: number;            // per unit of work
}

// BSR Item Definition
export interface BSRItem {
  code: string;             // e.g., 'RC0001'
  description: string;
  unit: string;             // 'cu.m', 'sq.m', 'kg', etc.
  category: ItemCategory;
  materials: ResourceCoefficient[];
  labour: LabourCoefficient[];
  machinery: MachineryCoefficient[];
  bsrVersions: Partial<Record<BSRVersion, { baseRate: number }>>;
}

// Configuration for Rate Calculation (Statutory Allowances)
export interface RateConfig {
  overheadProfit: number;   // % (default: 10, range 0-15)
  toolsPlantWastage: number; // % (default: 5)
  waterCharges: number;     // % (default: 1)
  includeGST: boolean;      // GST inclusion
  gstRate: number;          // GST % (default: 5)
}

// Market Rate Override
export interface MarketRateOverride {
  materialCode?: string;
  materialRate?: number;
  labourCategory?: LabourCategory;
  labourRate?: number;
  machineryCode?: string;
  machineryRate?: number;
}

// Rate Analysis Result
export interface RateAnalysisResult {
  itemCode: string;
  itemDescription: string;
  unit: string;
  bsrMode: DetailedRateBreakdown;
  marketMode: DetailedRateBreakdown;
  variance: number;         // percentage variance
}

// Detailed Cost Breakdown
export interface DetailedRateBreakdown {
  materialCost: number;
  labourCost: number;
  machineryCost: number;
  subtotal: number;
  wastage: number;          // Tools & Plant + Wastage
  waterCharges: number;
  subtotalWithAllowances: number;
  overheadProfit: number;
  preGSTRate: number;
  gst: number;
  finalRate: number;
}

// Custom Item (User-created Non-BSR item)
export interface CustomItem {
  id: string;
  description: string;
  unit: string;
  materials: { name: string; quantity: number; unit: string; rate: number }[];
  labour: { category: LabourCategory; manDays: number; rate: number }[];
  machinery: { name: string; hours: number; rate: number }[];
}

// BOQ Line Item
export interface BOQLineItem {
  itemCode: string;
  description: string;
  unit: string;
  quantity: number;
  ratePerUnit: number;
  totalAmount: number;
  breakdownPercentage?: {
    material: number;
    labour: number;
    machinery: number;
  };
}

// Project BOQ
export interface ProjectBOQ {
  projectName: string;
  location: Dzongkhag;
  bsrVersion: BSRVersion;
  rateMode: RateMode;
  generatedDate: Date;
  lineItems: BOQLineItem[];
  summary: {
    totalMaterial: number;
    totalLabour: number;
    totalMachinery: number;
    totalTaxes: number;
    grandTotal: number;
  };
}

// Application State
export interface AppState {
  selectedDzongkhag: Dzongkhag;
  selectedBSRVersion: BSRVersion;
  rateMode: RateMode;
  rateConfig: RateConfig;
  basicRates: BasicRates;
  labourRates: LabourRates;
  machineryRates: MachineryRates;
  marketOverrides: MarketRateOverride[];
  selectedItems: BSRItem[];
  customItems: CustomItem[];
}
