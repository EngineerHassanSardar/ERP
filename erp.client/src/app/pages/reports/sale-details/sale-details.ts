import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-sale-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sale-details.html',
  styleUrls: ['./sale-details.css']
})
export class SaleDetailsComponent implements OnInit {
  sales: any[] = [];
  filteredSales: any[] = [];
  
  searchQuery: string = '';
  searchBy: string = 'CustomerName';
  customerFilter: string = '';
  dateFrom: string = '';
  dateTo: string = '';

  customers: string[] = [];
  totals = { qty: 0, amount: 0, profit: 0 };

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.sales = this.reportService.getSales();
    this.filteredSales = [...this.sales];
    this.customers = [...new Set(this.sales.map(s => s.customer))];
    this.calculateTotals();
  }

  refresh() {
    let result = this.sales;

    if (this.customerFilter) {
      result = result.filter(s => s.customer === this.customerFilter);
    }
    if (this.dateFrom) {
      const from = new Date(this.dateFrom);
      result = result.filter(s => new Date(s.date) >= from);
    }
    if (this.dateTo) {
      const to = new Date(this.dateTo);
      result = result.filter(s => new Date(s.date) <= to);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(s => 
        this.searchBy === 'CustomerName' 
          ? s.customer.toLowerCase().includes(q)
          : s.invoiceNo.toLowerCase().includes(q)
      );
    }

    this.filteredSales = result;
    this.calculateTotals();
  }

  calculateTotals() {
    this.totals = {
      qty: this.filteredSales.reduce((sum, s) => sum + s.qty, 0),
      amount: this.filteredSales.reduce((sum, s) => sum + s.amount, 0),
      profit: this.filteredSales.reduce((sum, s) => sum + s.profit, 0)
    };
  }

  printReport() {
    window.print();
  }
}
