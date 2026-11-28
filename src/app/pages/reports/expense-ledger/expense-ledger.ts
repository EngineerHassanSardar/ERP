import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-expense-ledger',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expense-ledger.html'
})
export class ExpenseLedgerComponent implements OnInit {
  expenses: any[] = [];
  total: number = 0;

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.expenses = this.reportService.getExpenses();
    this.total = this.reportService.getExpenseTotals().total;
  }

  refresh() {
    this.load();
  }

  printReport() {
    window.print();
  }
}
