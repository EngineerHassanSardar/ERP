import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MazdooriFormComponent } from '../mazdoori-form/mazdoori-form';

interface CartRow {
  sNo: number;
  barcode: string;
  productName: string;
  unit: string;
  qty: number;
  price: number;
  discount: number;
  total: number;
  // Only set on mazdoori (labour) rows, so reports can track cost vs. charge
  isService?: boolean;
  mazdoor?: string;
  actualPrice?: number;
}

@Component({
  selector: 'app-pos-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule, MazdooriFormComponent],
  templateUrl: './pos-terminal.html',
  styleUrls: ['./pos-terminal.css']
})
export class PosTerminalComponent {
  customerType: 'Guest' | 'Customer' = 'Customer';
  selectedCustomerId: string = '';
  customerName: string = 'Walk-in Customer';
  customerBalance: number = 0;
  barcodeSearch: string = '';
  cart: CartRow[] = [];
  netDiscount: number = 0;
  paid: number = 0;
  paymentType: string = 'Cash Payment';

  isMazdooriOpen = false;

  masterProducts = [
    { barcode: '001', name: 'pakcem01', category: 'Cement', unit: 'Bag', price: 1500 },
    { barcode: '1059', name: 'TP PIPE PN 16', category: 'SANATORY', unit: 'Piece', price: 298 },
    { barcode: '1070', name: 'TP ELBOW 32M', category: 'SANATORY', unit: 'Piece', price: 80 }
  ];

  constructor(private router: Router) {}

  get subTotal(): number {
    return this.cart.reduce((sum, item) => sum + item.total, 0);
  }

  get netPrice(): number {
    return Math.max(0, this.subTotal - this.netDiscount);
  }

  get totalPrice(): number {
    return this.subTotal;
  }

  get grandTotal(): number {
    return this.netPrice;
  }

  get balance(): number {
    return this.grandTotal - this.paid;
  }

  onBarcodeEnter() {
    const term = this.barcodeSearch.trim().toLowerCase();
    if (!term) return;

    // Exact barcode match first, then fall back to name search
    const found =
      this.masterProducts.find(p => p.barcode === term) ??
      this.masterProducts.find(p => p.name.toLowerCase().includes(term));

    if (found) {
      const existingRow = this.cart.find(c => c.barcode === found.barcode && !c.isService);
      if (existingRow) {
        existingRow.qty += 1;
        this.calculateRow(existingRow);
      } else {
        this.cart.unshift({
          sNo: 0,
          barcode: found.barcode,
          productName: found.name,
          unit: found.unit,
          qty: 1,
          price: found.price,
          discount: 0,
          total: found.price
        });
        this.renumber();
      }
    } else {
      alert('Product not found in system!');
    }
    this.barcodeSearch = '';
  }

  calculateRow(item: CartRow) {
    item.total = Math.max(0, (item.qty * item.price) - item.discount);
  }

  removeItem(index: number) {
    this.cart.splice(index, 1);
    this.renumber();
  }

  clearCart() {
    this.cart = [];
    this.paid = 0;
    this.netDiscount = 0;
  }

  submitSale() {
    if (this.cart.length === 0) return;
    alert(`Receipt Generated!\nTotal: Rs ${this.grandTotal}\nPaid: Rs ${this.paid}\nChange: Rs ${this.balance}`);
    this.clearCart();
  }

  // Keeps the # column sequential after adding or removing rows
  private renumber() {
    this.cart.forEach((row, i) => (row.sNo = i + 1));
  }

  openNewCustomer() { this.router.navigate(['/hr/customer-registration']); }
  showProductDetails() { this.router.navigate(['/inventory/total-items']); }
  showPaymentDetails() { this.router.navigate(['/reports/sale-details']); }
  showReminders() { alert('No reminders.'); }
  showBooking() { this.router.navigate(['/hr/booking-history']); }

  openMazdoori() { this.isMazdooriOpen = true; }

  onMazdooriSaved(data: any) {
    if (data.loadingMazdoor) {
      this.addMazdooriRow('MAZ-LOAD', 'Loading Mazdoori', data.loadingMazdoor,
        data.loadingCustomerPrice, data.loadingActualPrice);
    }
    if (data.unLoadingMazdoor) {
      this.addMazdooriRow('MAZ-UNLOAD', 'Un-Loading Mazdoori', data.unLoadingMazdoor,
        data.unLoadingCustomerPrice, data.unLoadingActualPrice);
    }
    this.renumber();
    this.isMazdooriOpen = false;
  }

  private addMazdooriRow(barcode: string, label: string, mazdoor: string, customerPrice: number, actualPrice: number) {
    this.cart.unshift({
      sNo: 0,
      barcode,
      productName: `${label} - ${mazdoor}`,
      unit: 'Service',
      qty: 1,
      price: customerPrice,
      discount: 0,
      total: customerPrice,
      isService: true,
      mazdoor,
      actualPrice
    });
  }
}
