import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-sub-project-stock',
  standalone: true,
  imports: [CommonModule, FormsModule, NgApexchartsModule],
  templateUrl: './sub-project-stock.html'
})
export class SubProjectStockComponent implements OnInit {
  subProjects: any[] = [];
  totals: any = { stockSP: 0, stockPP: 0, qty: 0, profit: 0 };

  dateFrom: string = '2026-01-01';
  dateTo: string = '2026-12-31';

  chartOptions: any = {
    series: [],
    chart: { type: 'pie', height: 400, fontFamily: 'Inter, sans-serif' },
    labels: [],
    colors: ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#06b6d4', '#84cc16', '#a855f7', '#eab308', '#64748b', '#22c55e', '#f43f5e', '#0ea5e9', '#d946ef'],
    legend: {
      position: 'right',
      fontSize: '10px',
      markers: { radius: 8 },
      itemMargin: { horizontal: 4, vertical: 2 }
    },
    dataLabels: { enabled: false },
    tooltip: { y: { formatter: (val: number) => val + '%' } }
  };

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.loadReport();
  }

  loadReport() {
    this.subProjects = this.reportService.getSubProjectStats();
    this.totals = this.reportService.getSubProjectTotals();

    const pie = this.reportService.getSubProjectPieChart();
    this.chartOptions = {
      ...this.chartOptions,
      series: pie.series,
      labels: pie.labels
    };
  }

  refresh() {
    this.loadReport();
  }

  printReport() {
    window.print();
  }
}
