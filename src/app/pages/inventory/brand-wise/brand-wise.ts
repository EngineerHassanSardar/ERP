import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brand-wise',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brand-wise.html'
})
export class BrandWiseComponent {
  brands = [
    { brand: 'Cement',       items: 12, totalStock: 603, costValue: 755000, saleValue: 900000, profit: 145000 },
    { brand: 'Block',        items: 8,  totalStock: 6952, costValue: 500000, saleValue: 620000, profit: 120000 },
    { brand: 'Steel',        items: 6,  totalStock: 16417, costValue: 350000, saleValue: 390000, profit: 40000 },
    { brand: 'Chips',        items: 4,  totalStock: 990, costValue: 250000, saleValue: 320000, profit: 70000 },
    { brand: 'Khaka',        items: 3,  totalStock: 400, costValue: 100000, saleValue: 150000, profit: 50000 },
    { brand: 'General',      items: 5,  totalStock: 730, costValue: 80000, saleValue: 95000, profit: 15000 },
    { brand: 'SANATORY',     items: 10, totalStock: 2010, costValue: 60000, saleValue: 90000, profit: 30000 },
    { brand: 'Crush',        items: 2,  totalStock: 98, costValue: 40000, saleValue: 50000, profit: 10000 }
  ];

  get totalStock() { return this.brands.reduce((s, b) => s + b.totalStock, 0); }
  get totalCost()  { return this.brands.reduce((s, b) => s + b.costValue, 0); }
  get totalSale()  { return this.brands.reduce((s, b) => s + b.saleValue, 0); }
  get totalProfit(){ return this.brands.reduce((s, b) => s + b.profit, 0); }
}
