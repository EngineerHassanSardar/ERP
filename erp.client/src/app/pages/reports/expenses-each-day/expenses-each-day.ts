import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-expenses-each-day',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses-each-day.html'
})
export class ExpensesEachDayComponent implements OnInit {
  days: any[] = [];
  isLoading = true;

  constructor(private reportService: ReportService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }
  refresh() { this.load(); }

  load() {
    this.isLoading = true;
    setTimeout(() => {
      this.days = this.reportService.getExpensesEachDay();
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }

  dayTotal(items: any[]): number { return items.reduce((s, i) => s + i.amount, 0); }
}
