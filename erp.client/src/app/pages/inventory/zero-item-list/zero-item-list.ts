import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-zero-item-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './zero-item-list.html'
})
export class ZeroItemListComponent implements OnInit {
  searchTerm = '';
  isLoading = true;

  zeroItems = [
    { id: 1, itemName: 'TP PIPE PN 16 5...', productCode: '1062', category: 'SANATORY', brand: 'PPR', stock: 0, lastPurchase: '2026-10-15', unit: 'Piece' },
    { id: 2, itemName: 'TP ELBOW 32M', productCode: '1070', category: 'SANATORY', brand: 'PPR', stock: 0, lastPurchase: '2026-09-20', unit: 'Piece' },
    { id: 3, itemName: 'Block 6"', productCode: 'BLK-006', category: 'Block', brand: 'Local', stock: 0, lastPurchase: '2026-08-01', unit: 'Piece' }
  ];

  constructor(private cdr: ChangeDetectorRef) {}

  get filteredItems() {
    if (!this.searchTerm) return this.zeroItems;
    const term = this.searchTerm.toLowerCase();
    return this.zeroItems.filter(i =>
      i.itemName.toLowerCase().includes(term) ||
      i.productCode.toLowerCase().includes(term) ||
      i.category.toLowerCase().includes(term)
    );
  }

  ngOnInit() {
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }
}
