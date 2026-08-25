/**
 * Core Calculation Engine for Rate Analysis
 * Implements MoIT/LMC standard formulas for unit rate calculations
 */

import {
  BasicRates,
  LabourRates,
  MachineryRates,
  RateConfig,
  BSRItem,
  DetailedRateBreakdown,
  RateAnalysisResult,
  MarketRateOverride,
  BSRVersion,
  Dzongkhag,
  DZONGKHAG_MULTIPLIERS,
} from '@/types';

export class RateAnalysisEngine {
  private basicRates: BasicRates;
  private labourRates: LabourRates;
  private machineryRates: MachineryRates;
  private rateConfig: RateConfig;
  private locationMultiplier: number;

  constructor(
    basicRates: BasicRates,
    labourRates: LabourRates,
    machineryRates: MachineryRates,
    rateConfig: RateConfig,
    dzongkhag: Dzongkhag
  ) {
    this.basicRates = basicRates;
    this.labourRates = labourRates;
    this.machineryRates = machineryRates;
    this.rateConfig = rateConfig;
    this.locationMultiplier = DZONGKHAG_MULTIPLIERS[dzongkhag] || 1.0;
  }

  /**
   * Calculate detailed cost breakdown for a BSR item
   * Formula: Material + Labour + Machinery + Wastage + Water + OHP + GST
   */
  public calculateItemRate(
    item: BSRItem,
    bsrVersion: BSRVersion,
    overrides?: MarketRateOverride[]
  ): DetailedRateBreakdown {
    // Material Cost
    const materialCost = this.calculateMaterialCost(item, overrides);

    // Labour Cost
    const labourCost = this.calculateLabourCost(item, overrides);

    // Machinery Cost
    const machineryCost = this.calculateMachineryCost(item, overrides);

    // Subtotal
    const subtotal = materialCost + labourCost + machineryCost;

    // Wastage & Tools/Plant (5%)
    const wastage = (subtotal * this.rateConfig.toolsPlantWastage) / 100;

    // Water Charges (1%)
    const waterCharges = (subtotal * this.rateConfig.waterCharges) / 100;

    // Subtotal with allowances
    const subtotalWithAllowances = subtotal + wastage + waterCharges;

    // Overhead & Profit (default 10%)
    const overheadProfit = (subtotalWithAllowances * this.rateConfig.overheadProfit) / 100;

    // Pre-GST Rate
    const preGSTRate = subtotalWithAllowances + overheadProfit;

    // GST (if applicable, default 5%)
    const gst = this.rateConfig.includeGST
      ? (preGSTRate * this.rateConfig.gstRate) / 100
      : 0;

    // Final Rate (per unit of work)
    const finalRate = preGSTRate + gst;

    return {
      materialCost,
      labourCost,
      machineryCost,
      subtotal,
      wastage,
      waterCharges,
      subtotalWithAllowances,
      overheadProfit,
      preGSTRate,
      gst,
      finalRate,
    };
  }

  /**
   * Calculate full rate analysis comparing BSR and Market modes
   */
  public analyzeItem(
    item: BSRItem,
    bsrVersion: BSRVersion,
    marketOverrides?: MarketRateOverride[]
  ): RateAnalysisResult {
    const bsrMode = this.calculateItemRate(item, bsrVersion);
    const marketMode = this.calculateItemRate(item, bsrVersion, marketOverrides);

    // Calculate variance percentage
    const variance = ((marketMode.finalRate - bsrMode.finalRate) / bsrMode.finalRate) * 100;

    return {
      itemCode: item.code,
      itemDescription: item.description,
      unit: item.unit,
      bsrMode,
      marketMode,
      variance,
    };
  }

  /**
   * Calculate material cost component
   */
  private calculateMaterialCost(item: BSRItem, overrides?: MarketRateOverride[]): number {
    let cost = 0;

    for (const material of item.materials) {
      let rate = this.getMaterialRate(material.materialCode);

      // Apply market override if available
      if (overrides) {
        const override = overrides.find(o => o.materialCode === material.materialCode);
        if (override?.materialRate) {
          rate = override.materialRate;
        }
      }

      cost += material.quantity * rate * this.locationMultiplier;
    }

    return cost;
  }

  /**
   * Calculate labour cost component
   */
  private calculateLabourCost(item: BSRItem, overrides?: MarketRateOverride[]): number {
    let cost = 0;

    for (const labour of item.labour) {
      let rate = this.labourRates[labour.category];

      // Apply market override if available
      if (overrides) {
        const override = overrides.find(o => o.labourCategory === labour.category);
        if (override?.labourRate) {
          rate = override.labourRate;
        }
      }

      cost += labour.manDays * rate * this.locationMultiplier;
    }

    return cost;
  }

  /**
   * Calculate machinery cost component
   */
  private calculateMachineryCost(item: BSRItem, overrides?: MarketRateOverride[]): number {
    let cost = 0;

    for (const machinery of item.machinery) {
      let rate = this.getMachineryRate(machinery.machineryCode);

      // Apply market override if available
      if (overrides) {
        const override = overrides.find(o => o.machineryCode === machinery.machineryCode);
        if (override?.machineryRate) {
          rate = override.machineryRate;
        }
      }

      cost += machinery.hours * rate * this.locationMultiplier;
    }

    return cost;
  }

  /**
   * Get material rate by code
   */
  private getMaterialRate(code: string): number {
    const codePrefix = code.split('00')[0];

    switch (codePrefix) {
      case 'CEM':
        return this.basicRates.cement;
      case 'SND':
        return this.basicRates.sand;
      case 'AGG':
        return this.basicRates.aggregate;
      case 'STL':
        return this.basicRates.tmtSteel;
      case 'AAC':
        return this.basicRates.aacBlock;
      case 'CGI':
        return this.basicRates.cgiSheet;
      default:
        return 0;
    }
  }

  /**
   * Get machinery rate by code
   */
  private getMachineryRate(code: string): number {
    const codePrefix = code.split('00')[0];

    switch (codePrefix) {
      case 'MIX':
        return this.machineryRates.concreteMixer;
      case 'VIB':
        return this.machineryRates.vibrator;
      case 'ROL':
        return this.machineryRates.rollerCompactor;
      case 'EXC':
        return this.machineryRates.excavator;
      default:
        return 0;
    }
  }

  /**
   * Update rates dynamically
   */
  public updateBasicRates(rates: Partial<BasicRates>): void {
    this.basicRates = { ...this.basicRates, ...rates };
  }

  public updateLabourRates(rates: Partial<LabourRates>): void {
    this.labourRates = { ...this.labourRates, ...rates };
  }

  public updateMachineryRates(rates: Partial<MachineryRates>): void {
    this.machineryRates = { ...this.machineryRates, ...rates };
  }

  public updateRateConfig(config: Partial<RateConfig>): void {
    this.rateConfig = { ...this.rateConfig, ...config };
  }

  public setLocationMultiplier(dzongkhag: Dzongkhag): void {
    this.locationMultiplier = DZONGKHAG_MULTIPLIERS[dzongkhag] || 1.0;
  }
}
