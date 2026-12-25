import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, NgApexchartsModule],
  templateUrl: './categories.html'
})
export class CategoriesReportComponent implements OnInit {
  categories: any[] = [];
  totals: any = { stockSP: 0, stockPP: 0, units: 0, profit: 0 };
  dateFrom: string = '2026-01-01';
  dateTo: string = '2026-12-31';
  isLoading = true;

  public series: number[] = [];
  public labels: string[] = [];

  public chart: any = {
    type: 'pie',
    height: 380,
    fontFamily: 'Inter, sans-serif',
    responsive: [
      { breakpoint: 640, options: { chart: { height: 280 }, legend: { position: 'bottom' } } }
    ]
  };
  public colors: string[] = [
    '#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6',
    '#ec4899', '#14b8a6', '#f97316', '#06b6d4', '#84cc16'
  ];
  public legend: any = { position: 'bottom', fontSize: '13px', markers: { radius: 10 } };
  public dataLabels: any = { enabled: true, style: { fontSize: '12px', fontWeight: 600 } };
  public tooltip: any = { y: { formatter: (val: number) => val + '%' } };

  constructor(private reportService: ReportService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadReport(); }

  loadReport() {
    this.isLoading = true;
    setTimeout(() => {
      this.categories = this.reportService.getCategoryStats();
      this.totals = this.reportService.getCategoryTotals();
      const pie = this.reportService.getCategoryPieChart();
      this.series = pie.series;
      this.labels = pie.labels;
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }

  refresh() { this.loadReport(); }
}
