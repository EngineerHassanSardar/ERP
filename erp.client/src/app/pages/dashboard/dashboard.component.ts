import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';

type Period = '7D' | '30D' | '12M';

interface Kpi {
  label: string;
  target: number;
  display: number;          // animated number
  icon: string;
  accent: string;           // hex, used by the sparkline and icon
  iconBg: string;           // tailwind classes
  trend?: string;
  trendGood?: boolean;      // green when true, red when false
  chip?: string;            // plain note instead of a trend
  spark: any;               // sparkline chart options
}

interface StockLevel {
  name: string;
  detail: string;
  percent: number;
  color: string;            // tailwind bg class
}

interface Activity {
  id: string;
  entity: string;
  type: string;
  amount: number;
  incoming: boolean;
  status: 'Paid' | 'Pending' | 'Overdue';
  time: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './dashboard.component.html',
  styles: [`
    /* One orchestrated entrance: cards and rows rise in one after another */
    .rise {
      opacity: 0;
      transform: translateY(14px);
      animation: rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) forwards;
    }
    @keyframes rise {
      to { opacity: 1; transform: translateY(0); }
    }
    .bar-fill {
      transition: width 1.1s cubic-bezier(0.2, 0.7, 0.2, 1);
    }
    @media (prefers-reduced-motion: reduce) {
      .rise { animation: none; opacity: 1; transform: none; }
      .bar-fill { transition: none; }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {

  period: Period = '7D';
  periods: Period[] = ['7D', '30D', '12M'];

  barsReady = false;                 // lets the progress bars grow after load
  private rafId = 0;
  private timerId: ReturnType<typeof setTimeout> | undefined;

  // ---------- SHARED CHART LOOK ----------
  private font = 'Inter, sans-serif';

  private animations = {
    enabled: true,
    easing: 'easeinout',
    speed: 900,
    animateGradually: { enabled: true, delay: 120 },
    dynamicAnimation: { enabled: true, speed: 500 }
  };

  private compact = (v: number): string =>
    v >= 1000000 ? (v / 1000000).toFixed(1) + 'M' : v >= 1000 ? Math.round(v / 1000) + 'k' : String(v);

  private rs = (v: number): string =>
    'Rs ' + Math.round(v).toLocaleString('en-US');

  private spark(data: number[], color: string): any {
    return {
      series: [{ name: '', data }],
      chart: {
        type: 'area', height: 46, sparkline: { enabled: true },
        animations: this.animations, fontFamily: this.font
      },
      stroke: { curve: 'smooth', width: 2 },
      fill: { type: 'gradient', gradient: { opacityFrom: 0.35, opacityTo: 0, stops: [0, 100] } },
      colors: [color],
      tooltip: { enabled: false }
    };
  }

  // ---------- KPI CARDS ----------
  kpis: Kpi[] = [
    {
      label: 'Total Revenue', target: 1245000, display: 0, icon: 'fa-sack-dollar',
      accent: '#3b82f6', iconBg: 'bg-blue-50 text-blue-600',
      trend: '+15.2% vs last month', trendGood: true,
      spark: this.spark([31, 40, 28, 51, 42, 66, 71], '#3b82f6')
    },
    {
      label: 'Total Expenses', target: 452000, display: 0, icon: 'fa-receipt',
      accent: '#f43f5e', iconBg: 'bg-rose-50 text-rose-600',
      trend: '+4.1% vs last month', trendGood: false,
      spark: this.spark([22, 28, 35, 30, 33, 36, 38], '#f43f5e')
    },
    {
      label: 'Net Profit', target: 793000, display: 0, icon: 'fa-chart-line',
      accent: '#10b981', iconBg: 'bg-emerald-50 text-emerald-600',
      trend: '+22.4% vs last month', trendGood: true,
      spark: this.spark([9, 12, 8, 21, 18, 30, 33], '#10b981')
    },
    {
      label: 'Total Inventory Value', target: 3400000, display: 0, icon: 'fa-boxes-stacked',
      accent: '#f59e0b', iconBg: 'bg-amber-50 text-amber-600',
      chip: 'Across 3 warehouses',
      spark: this.spark([30, 32, 31, 34, 33, 35, 34], '#f59e0b')
    }
  ];

  // ---------- REVENUE vs EXPENSES (switchable period) ----------
  private periodData: Record<Period, { categories: string[]; revenue: number[]; expenses: number[] }> = {
    '7D': {
      categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      revenue: [31000, 40000, 28000, 51000, 42000, 109000, 100000],
      expenses: [11000, 32000, 45000, 32000, 34000, 52000, 41000]
    },
    '30D': {
      categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
      revenue: [260000, 310000, 295000, 380000],
      expenses: [120000, 135000, 150000, 147000]
    },
    '12M': {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      revenue: [820, 910, 880, 1040, 990, 1120, 1210, 1180, 1260, 1300, 1245].map(v => v * 1000),
      expenses: [410, 430, 460, 480, 470, 500, 520, 510, 540, 560, 452].map(v => v * 1000)
    }
  };

  revenueSeries: any[] = [];
  revenueXaxis: any = {};

  revenueChart: any = {
    chart: {
      height: 320, type: 'area', fontFamily: this.font,
      toolbar: { show: false }, zoom: { enabled: false },
      animations: this.animations
    },
    colors: ['#3b82f6', '#10b981'],
    dataLabels: { enabled: false },
    stroke: { curve: 'smooth', width: 3 },
    fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.02, stops: [0, 95, 100] } },
    grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
    yaxis: { labels: { style: { colors: '#94a3b8' }, formatter: (v: number) => this.compact(v) } },
    legend: { position: 'top', horizontalAlign: 'right', markers: { size: 6 } },
    tooltip: { shared: true, y: { formatter: (v: number) => this.rs(v) } },
    markers: { size: 0, hover: { size: 5 } }
  };

  // ---------- REVENUE BY CHANNEL (donut) ----------
  donutChart: any = {
    series: [440000, 550000, 130000, 430000],
    labels: ['Cement', 'Steel', 'Blocks', 'Bricks'],
    chart: { type: 'donut', height: 300, fontFamily: this.font, animations: this.animations },
    colors: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
    dataLabels: { enabled: false },
    legend: { position: 'bottom', markers: { size: 6 } },
    stroke: { width: 3, colors: ['#ffffff'] },
    plotOptions: {
      pie: {
        expandOnClick: true,
        donut: {
          size: '74%',
          labels: {
            show: true,
            name: { show: true, fontSize: '13px', color: '#64748b' },
            value: { show: true, fontSize: '24px', fontWeight: 700, color: '#0f172a', formatter: (v: string) => this.compact(Number(v)) },
            total: {
              show: true,
              label: 'Total sales',
              color: '#64748b',
              formatter: (w: any) =>
                this.compact(w.globals.seriesTotals.reduce((a: number, b: number) => a + b, 0))
            }
          }
        }
      }
    }
  };

  // ---------- PURCHASES vs SALES (columns) ----------
  barSeries = [
    { name: 'Purchases', data: [310, 280, 350, 420, 390, 450] },
    { name: 'Sales', data: [420, 390, 480, 560, 520, 640] }
  ];

  barChart: any = {
    chart: {
      type: 'bar', height: 300, fontFamily: this.font,
      toolbar: { show: false }, animations: this.animations
    },
    colors: ['#94a3b8', '#3b82f6'],
    plotOptions: { bar: { borderRadius: 6, columnWidth: '42%', borderRadiusApplication: 'end' } },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 2, colors: ['transparent'] },
    xaxis: {
      categories: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      axisBorder: { show: false }, axisTicks: { show: false },
      labels: { style: { colors: '#94a3b8' } }
    },
    yaxis: { labels: { style: { colors: '#94a3b8' }, formatter: (v: number) => v + 'k' } },
    grid: { borderColor: '#f1f5f9', strokeDashArray: 4 },
    legend: { position: 'top', horizontalAlign: 'right', markers: { size: 6 } },
    tooltip: { y: { formatter: (v: number) => 'Rs ' + v + 'k' } }
  };

  // ---------- SUPPLIER PAYMENTS (radial gauge) ----------
  gaugeSeries = [78];

  gaugeChart: any = {
    chart: { type: 'radialBar', height: 280, fontFamily: this.font, animations: this.animations },
    plotOptions: {
      radialBar: {
        startAngle: -135, endAngle: 135,
        hollow: { size: '62%' },
        track: { background: '#f1f5f9', strokeWidth: '100%' },
        dataLabels: {
          name: { offsetY: 22, color: '#64748b', fontSize: '13px' },
          value: { offsetY: -16, fontSize: '32px', fontWeight: 700, color: '#0f172a', formatter: (v: number) => v + '%' }
        }
      }
    },
    fill: {
      type: 'gradient',
      gradient: { shade: 'dark', type: 'horizontal', gradientToColors: ['#10b981'], stops: [0, 100] }
    },
    colors: ['#3b82f6'],
    stroke: { lineCap: 'round' },
    labels: ['Paid to suppliers']
  };

  // ---------- STOCK LEVELS ----------
  stock: StockLevel[] = [
    { name: 'Cement', detail: '1,240 of 1,600 bags', percent: 78, color: 'bg-blue-500' },
    { name: 'Steel', detail: '9.4 of 12 tons', percent: 62, color: 'bg-emerald-500' },
    { name: 'Blocks', detail: '4,100 of 10,000 pcs', percent: 41, color: 'bg-amber-500' },
    { name: 'Bricks', detail: '7,900 of 8,500 pcs', percent: 93, color: 'bg-violet-500' }
  ];

  // ---------- RECENT ACTIVITY ----------
  activity: Activity[] = [
    { id: 'INV-9021', entity: 'Acme Corp', type: 'Sales Invoice', amount: 125000, incoming: true, status: 'Paid', time: '10 min ago' },
    { id: 'PO-9022', entity: 'Global Supplies Ltd', type: 'Purchase Order', amount: 32000, incoming: false, status: 'Pending', time: '45 min ago' },
    { id: 'INV-9023', entity: 'Tech Solutions Inc', type: 'Sales Invoice', amount: 84500, incoming: true, status: 'Paid', time: '2 hrs ago' },
    { id: 'PO-9024', entity: 'Kohat Cement', type: 'Purchase Order', amount: 131400, incoming: false, status: 'Overdue', time: 'Yesterday' }
  ];

  // ---------- LIFECYCLE ----------
  ngOnInit(): void {
    this.applyPeriod();
    this.animateKpis();

    // Let the progress bars grow once the page has appeared
    this.timerId = setTimeout(() => (this.barsReady = true), 350);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.rafId);
    if (this.timerId) clearTimeout(this.timerId);
  }

  // ---------- PERIOD SWITCH ----------
  setPeriod(p: Period): void {
    this.period = p;
    this.applyPeriod();
  }

  private applyPeriod(): void {
    const d = this.periodData[this.period];

    this.revenueSeries = [
      { name: 'Revenue', data: d.revenue },
      { name: 'Expenses', data: d.expenses }
    ];

    this.revenueXaxis = {
      categories: d.categories,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { style: { colors: '#94a3b8' } }
    };
  }

  get periodRevenue(): number {
    return this.periodData[this.period].revenue.reduce((a, b) => a + b, 0);
  }

  get periodExpenses(): number {
    return this.periodData[this.period].expenses.reduce((a, b) => a + b, 0);
  }

  // ---------- COUNT-UP NUMBERS ----------
  private animateKpis(): void {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduce) {
      this.kpis.forEach(k => (k.display = k.target));
      return;
    }

    const duration = 1300;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);   // ease-out

      this.kpis.forEach(k => (k.display = Math.round(k.target * eased)));

      if (t < 1) this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }
}
