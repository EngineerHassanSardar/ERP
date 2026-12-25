import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgApexchartsModule } from 'ng-apexcharts';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-profit-by-area',
  standalone: true,
  imports: [CommonModule, FormsModule, NgApexchartsModule],
  templateUrl: './profit-by-area.html'
})
export class ProfitByAreaComponent implements OnInit {
  areas: any[] = [];
  totals: any = { profit: 0 };
  dateFrom: string = '2026-01-01';
  dateTo: string = '2026-12-31';
  isLoading = true;

  public series: any[] = [];
  public categories: string[] = [];

  public chart: any = {
    type: 'bar',
    height: 400,
    fontFamily: 'Inter, sans-serif',
    toolbar: { show: false },
    responsive: [
      { breakpoint: 640, options: { chart: { height: 300 } } }
    ]
  };

  public plotOptions: any = {
    bar: { horizontal: false, columnWidth: '55%', borderRadius: 4, dataLabels: { position: 'top' } }
  };

  public dataLabels: any = {
    enabled: true, offsetY: -20,
    style: { fontSize: '10px', colors: ['#475569'] },
    formatter: (val: number) => val.toLocaleString()
  };

  public colors: string[] = ['#3b82f6'];
  public xaxis: any = {
    categories: [],
    labels: { style: { fontSize: '10px' }, rotate: -45, rotateAlways: true }
  };
  public yaxis: any = {
    labels: { formatter: (val: number) => 'Rs ' + (val / 1000).toFixed(0) + 'k' }
  };
  public grid: any = { borderColor: '#f1f5f9', strokeDashArray: 4 };
  public tooltip: any = { y: { formatter: (val: number) => 'Rs ' + val.toLocaleString() } };

  constructor(private reportService: ReportService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.loadReport(); }

  loadReport() {
    this.isLoading = true;
    setTimeout(() => {
      this.areas = this.reportService.getAreaProfit();
      this.totals = this.reportService.getAreaProfitTotals();
      const chart = this.reportService.getAreaProfitChart();
      this.series = chart.series;
      this.categories = chart.categories;
      this.xaxis = { ...this.xaxis, categories: chart.categories };
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }

  refresh() { this.loadReport(); }
  printReport() { window.print(); }
}
