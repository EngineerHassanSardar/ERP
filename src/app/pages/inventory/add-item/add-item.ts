import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [CommonModule, FormsModule], // <-- CRITICAL: This makes ngModel and ngFor work
  templateUrl: './add-item.html'
})
export class AddItemComponent {
  selectedBrand: string = '';
  selectedSubBrand: string = '';

  // Data for Nested Dropdowns
  brands = ['Block', 'Bricks', 'Building Wire', 'Cement', 'Chips', 'Crush'];
  
  subBrandsMap: any = {
    'Block': ['5"', '4"', '8"', 'PF', '33J'],
    'Bricks': ['PF', '33J', 'Awal 33', 'Pila 33', 'Cancur'],
    'Building Wire': ['Bw'],
    'Cement': ['PakCem', 'Kohat', 'Cherat', 'Deewan', 'BestWay', 'Lucky'],
    'Chips': ['Chips 1', 'Chips 2'],
    'Crush': ['Crush 1', 'Crush 2']
  };

  get availableSubBrands() {
    return this.subBrandsMap[this.selectedBrand] || [];
  }

  onBrandChange() {
    this.selectedSubBrand = ''; // Reset sub-brand when parent brand changes
  }
}
