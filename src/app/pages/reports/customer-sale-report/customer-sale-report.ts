import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-customer-sale-report',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-sale-report.html',
  styleUrls: ['./customer-sale-report.css']
})
export class CustomerSaleReportComponent implements OnInit {
  reportData: any[] = [];
  searchQuery = '';
  
  // Totals
  totalInvoices = 0;
  totalQty = 0;
  totalAmount = 0;
  totalProfit = 0;

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.reportData = this.reportService.getCustomerSaleReport();
    this.calculateTotals();
  }

  get filteredData() {
    if (!this.searchQuery) return this.reportData;
    const q = this.searchQuery.toLowerCase();
    return this.reportData.filter(r => r.customer.toLowerCase().includes(q));
  }

  calculateTotals() {
    const totals = this.reportService.getCustomerSaleTotals();
    this.totalInvoices = totals.invoices;
    this.totalQty = totals.totalQty;
    this.totalAmount = totals.totalAmount;
    this.totalProfit = totals.totalProfit;
  }
}
