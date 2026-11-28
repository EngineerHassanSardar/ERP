import { Component, OnInit } from '@angular/core';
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

  constructor(private reportService: ReportService) {}

  ngOnInit() { this.load(); }
  refresh() { this.load(); }
  load() { this.days = this.reportService.getExpensesEachDay(); }

  dayTotal(items: any[]): number {
    return items.reduce((s, i) => s + i.amount, 0);
  }
}
