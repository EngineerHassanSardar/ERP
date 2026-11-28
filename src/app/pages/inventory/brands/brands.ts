import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './brands.html'
})
export class BrandsComponent {
  newBrandName: string = '';
  searchQuery: string = '';
  brands = [
    { sNo: 1, name: 'Block' },
    { sNo: 2, name: 'Bricks' },
    { sNo: 3, name: 'Building Wire' },
    { sNo: 4, name: 'Cement' },
    { sNo: 5, name: 'Chips' },
  ];
  selectedBrandId: number | null = null;

  get filteredBrands() {
    if (!this.searchQuery) return this.brands;
    return this.brands.filter(b => b.name.toLowerCase().includes(this.searchQuery.toLowerCase()));
  }

  addBrand() {
    if (this.newBrandName.trim()) {
      const nextId = this.brands.length > 0 ? Math.max(...this.brands.map(b => b.sNo)) + 1 : 1;
      this.brands.push({ sNo: nextId, name: this.newBrandName });
      this.newBrandName = '';
    }
  }
  selectBrand(id: number) { this.selectedBrandId = id; }
}
