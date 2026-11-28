import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-purchase-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './purchase-report.html'
})
export class PurchaseReportComponent implements OnInit {
  invoices: any[] = [];
  totals: any = { totalAmount: 0, totalPaid: 0, totalBalance: 0 };

  dateFrom: string = '2026-11-01';
  dateTo: string = '2026-11-30';
  supplierFilter: string = '';

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.loadReport();
  }

  loadReport() {
    this.invoices = this.reportService.getPurchaseInvoices();
    this.totals = this.reportService.getPurchaseReportTotals();
  }

  get filteredInvoices() {
    if (!this.supplierFilter) return this.invoices;
    const term = this.supplierFilter.toLowerCase();
    return this.invoices.filter(p =>
      p.supplier.toLowerCase().includes(term) ||
      p.company.toLowerCase().includes(term)
    );
  }

  refresh() {
    this.loadReport();
  }

  printReport() {
    window.print();
  }
}
