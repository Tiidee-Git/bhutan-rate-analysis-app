/**
 * Export utilities for PDF and Excel formats
 */

import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { ProjectBOQ } from '@/types';

export class BOQExporter {
  /**
   * Export BOQ to PDF
   */
  static exportToPDF(boq: ProjectBOQ, filename: string = 'BOQ.pdf'): void {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;

    // Header
    doc.setFontSize(16);
    doc.text('BILL OF QUANTITIES (BOQ)', pageWidth / 2, yPosition, { align: 'center' });
    yPosition += 10;

    // Project Info
    doc.setFontSize(10);
    doc.text(`Project: ${boq.projectName}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Location: ${boq.location}`, 20, yPosition);
    yPosition += 6;
    doc.text(`BSR Version: ${boq.bsrVersion}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Rate Mode: ${boq.rateMode.toUpperCase()}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Generated: ${new Date(boq.generatedDate).toLocaleDateString()}`, 20, yPosition);
    yPosition += 10;

    // Table Headers
    const headers = ['Code', 'Description', 'Unit', 'Qty', 'Rate (Nu.)', 'Amount (Nu.)'];
    const columnWidths = [20, 60, 15, 15, 25, 30];
    let xPosition = 20;

    doc.setFontSize(9);
    doc.setFillColor(41, 41, 41);
    doc.setTextColor(255, 255, 255);
    headers.forEach((header, i) => {
      doc.text(header, xPosition, yPosition, { maxWidth: columnWidths[i] });
      xPosition += columnWidths[i];
    });
    yPosition += 8;

    // Table Rows
    doc.setTextColor(0, 0, 0);
    doc.setFillColor(240, 240, 240);
    let rowIndex = 0;

    for (const item of boq.lineItems) {
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = 20;
      }

      xPosition = 20;
      const row = [
        item.itemCode,
        item.description,
        item.unit,
        item.quantity.toString(),
        item.ratePerUnit.toFixed(2),
        item.totalAmount.toFixed(2),
      ];

      if (rowIndex % 2 === 0) {
        doc.setFillColor(240, 240, 240);
        doc.rect(20, yPosition - 6, pageWidth - 40, 7, 'F');
      }

      row.forEach((cell, i) => {
        doc.text(cell, xPosition, yPosition, {
          maxWidth: columnWidths[i],
          align: i >= 3 ? 'right' : 'left',
        });
        xPosition += columnWidths[i];
      });

      yPosition += 7;
      rowIndex++;
    }

    // Summary
    yPosition += 5;
    doc.setFontSize(10);
    doc.setFont(undefined, 'bold');
    doc.text('SUMMARY', 20, yPosition);
    yPosition += 8;

    doc.setFont(undefined, 'normal');
    doc.setFontSize(9);
    doc.text(`Total Material Cost:  Nu. ${boq.summary.totalMaterial.toFixed(2)}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Total Labour Cost:    Nu. ${boq.summary.totalLabour.toFixed(2)}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Total Machinery Cost: Nu. ${boq.summary.totalMachinery.toFixed(2)}`, 20, yPosition);
    yPosition += 6;
    doc.text(`Total Taxes:          Nu. ${boq.summary.totalTaxes.toFixed(2)}`, 20, yPosition);
    yPosition += 8;

    doc.setFont(undefined, 'bold');
    doc.setFontSize(11);
    doc.text(`GRAND TOTAL:          Nu. ${boq.summary.grandTotal.toFixed(2)}`, 20, yPosition);

    doc.save(filename);
  }

  /**
   * Export BOQ to Excel
   */
  static exportToExcel(boq: ProjectBOQ, filename: string = 'BOQ.xlsx'): void {
    const workbook = XLSX.utils.book_new();

    // Prepare data
    const data = [
      ['BILL OF QUANTITIES (BOQ)'],
      [''],
      ['Project Name:', boq.projectName],
      ['Location:', boq.location],
      ['BSR Version:', boq.bsrVersion],
      ['Rate Mode:', boq.rateMode.toUpperCase()],
      ['Generated Date:', new Date(boq.generatedDate).toLocaleDateString()],
      [''],
      ['Item Code', 'Description', 'Unit', 'Quantity', 'Rate (Nu.)', 'Total Amount (Nu.)'],
    ];

    // Add line items
    for (const item of boq.lineItems) {
      data.push([
        item.itemCode,
        item.description,
        item.unit,
        item.quantity,
        item.ratePerUnit,
        item.totalAmount,
      ]);
    }

    // Add summary
    data.push(['']);
    data.push(['SUMMARY']);
    data.push(['Total Material Cost:', boq.summary.totalMaterial]);
    data.push(['Total Labour Cost:', boq.summary.totalLabour]);
    data.push(['Total Machinery Cost:', boq.summary.totalMachinery]);
    data.push(['Total Taxes:', boq.summary.totalTaxes]);
    data.push(['GRAND TOTAL:', boq.summary.grandTotal]);

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    worksheet['!cols'] = [
      { wch: 15 },
      { wch: 40 },
      { wch: 10 },
      { wch: 12 },
      { wch: 15 },
      { wch: 18 },
    ];

    XLSX.utils.book_append_sheet(workbook, worksheet, 'BOQ');
    XLSX.writeFile(workbook, filename);
  }

  /**
   * Export rate analysis sheet
   */
  static exportRateAnalysisToExcel(
    items: Array<{
      code: string;
      description: string;
      unit: string;
      bsrRate: number;
      marketRate: number;
      variance: number;
    }>,
    filename: string = 'RateAnalysis.xlsx'
  ): void {
    const workbook = XLSX.utils.book_new();

    const data = [
      ['RATE ANALYSIS REPORT'],
      [''],
      ['Item Code', 'Description', 'Unit', 'BSR Rate (Nu.)', 'Market Rate (Nu.)', 'Variance (%)'],
    ];

    for (const item of items) {
      data.push([
        item.code,
        item.description,
        item.unit,
        item.bsrRate,
        item.marketRate,
        item.variance,
      ]);
    }

    const worksheet = XLSX.utils.aoa_to_sheet(data);
    worksheet['!cols'] = [
      { wch: 15 },
      { wch: 40 },
      { wch: 10 },
      { wch: 18 },
      { wch: 18 },
      { wch: 15 },
    ];

    XLSX.utils.book_append_sheet(workbook, worksheet, 'Analysis');
    XLSX.writeFile(workbook, filename);
  }
}
