import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-expenses-period',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses-period.html'
})
export class ExpensesPeriodComponent implements OnInit {
  rows: any[] = [];
  grandTotal: number = 0;
  dateFrom: string = '2026-01-01';
  dateTo: string = '2026-12-31';

  constructor(private reportService: ReportService) {}

  ngOnInit() { this.loadReport(); }

  loadReport() {
    const result = this.reportService.getExpensesByPeriod(this.dateFrom, this.dateTo);
    this.rows = result.rows;
    this.grandTotal = result.grandTotal;
  }

  refresh() { this.loadReport(); }
}
