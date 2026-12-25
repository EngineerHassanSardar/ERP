import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sub-brand-wise',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sub-brand-wise.html'
})
export class SubBrandWiseComponent implements OnInit {
  selectedBrand = '';
  searchTerm = '';
  isLoading = true;

  brands = ['Block', 'Bricks', 'Building Wire', 'Cement', 'Chips', 'Crush'];

  subBrands = [
    { brand: 'Cement', subBrand: 'Cherat',    unit: 'Bag',  totalStock: 250, costValue: 612500, saleValue: 650000, profit: 37500 },
    { brand: 'Cement', subBrand: 'Bestway',   unit: 'Bag',  totalStock: 180, costValue: 441000, saleValue: 468000, profit: 27000 },
    { brand: 'Cement', subBrand: 'Lucky',     unit: 'Bag',  totalStock: 173, costValue: 424000, saleValue: 450000, profit: 26000 },
    { brand: 'Block',  subBrand: '5"',        unit: 'Piece', totalStock: 3000, costValue: 180000, saleValue: 240000, profit: 60000 },
    { brand: 'Block',  subBrand: '4"',        unit: 'Piece', totalStock: 3452, costValue: 250000, saleValue: 320000, profit: 70000 },
    { brand: 'Block',  subBrand: '6"',        unit: 'Piece', totalStock: 500, costValue: 70000, saleValue: 60000, profit: -10000 },
    { brand: 'Chips',  subBrand: 'Chips Palai', unit: 'SFT', totalStock: 990, costValue: 250000, saleValue: 320000, profit: 70000 },
    { brand: 'Bricks', subBrand: 'Awal 33',   unit: 'Piece', totalStock: 1500, costValue: 45000, saleValue: 60000, profit: 15000 },
    { brand: 'Building Wire', subBrand: 'Bw', unit: 'KG',    totalStock: 200, costValue: 20000, saleValue: 25000, profit: 5000 }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  get filtered() {
    let result = this.subBrands;
    if (this.selectedBrand) result = result.filter(s => s.brand === this.selectedBrand);
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(s =>
        s.subBrand.toLowerCase().includes(term) ||
        s.brand.toLowerCase().includes(term)
      );
    }
    return result;
  }

  get totalStock() { return this.filtered.reduce((s, b) => s + b.totalStock, 0); }
  get totalCost()  { return this.filtered.reduce((s, b) => s + b.costValue, 0); }
  get totalSale()  { return this.filtered.reduce((s, b) => s + b.saleValue, 0); }
  get totalProfit(){ return this.filtered.reduce((s, b) => s + b.profit, 0); }

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }
}
