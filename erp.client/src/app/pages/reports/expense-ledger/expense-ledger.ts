import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  isLoading = true;

  constructor(private reportService: ReportService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.isLoading = true;
    setTimeout(() => {
      this.expenses = this.reportService.getExpenses();
      this.total = this.reportService.getExpenseTotals().total;
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }

  refresh() { this.load(); }
  printReport() { window.print(); }
}
