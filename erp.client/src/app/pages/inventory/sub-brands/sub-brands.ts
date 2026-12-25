import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sub-brands',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sub-brands.html'
})
export class SubBrandsComponent {
  selectedBrand: string = '';
  newSubBrandName: string = '';
  searchQuery: string = '';
  brands = ['Block', 'Bricks', 'Building Wire', 'Cement'];
  subBrands = [
    { sNo: 1, category: 'Block', subCategory: '5"' },
    { sNo: 2, category: 'Block', subCategory: '4"' },
    { sNo: 3, category: 'Cement', subCategory: 'Cherat' },
  ];
  selectedSubBrandId: number | null = null;

  get filteredSubBrands() {
    if (!this.searchQuery) return this.subBrands;
    return this.subBrands.filter(sb => sb.subCategory.toLowerCase().includes(this.searchQuery.toLowerCase()));
  }

  addSubBrand() {
    if (this.selectedBrand && this.newSubBrandName.trim()) {
      const nextId = this.subBrands.length > 0 ? Math.max(...this.subBrands.map(sb => sb.sNo)) + 1 : 1;
      this.subBrands.push({ sNo: nextId, category: this.selectedBrand, subCategory: this.newSubBrandName });
      this.newSubBrandName = '';
    }
  }
  selectSubBrand(id: number) { this.selectedSubBrandId = id; }
}
