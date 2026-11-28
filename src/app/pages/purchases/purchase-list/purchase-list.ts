import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PopupComponent } from '../../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../../shared/confirm-modal/confirm-modal.component';

type PopupType = 'success' | 'error' | 'warning';
type PeriodMode = 'today' | 'month' | 'year' | 'all' | 'custom';
type PayStatus = 'Paid' | 'Partial' | 'Unpaid';

interface PurchaseItem {
  barcode: string;
  nameENG: string;
  nameURD: string;
  unit: string;
  costPrice: number;
  quantity: number;
  total: number;
}

interface PurchaseRecord {
  id: number;
  supplierId: number;
  supplierName: string;
  company: string;
  totalAmount: number;
  netDiscount: number;
  rent: number;
  otherAmount: number;
  grandNet: number;
  paid: number;
  balance: number;
  date: string;        // YYYY-MM-DD
  time: string;        // HH:mm
  companyInvDate: string;
  purchaser: string;
  bankName: string;
  branchCode: string;
  receiptNo: string;
  remarks: string;
  pictureUrl: string | null;
  items: PurchaseItem[];
}

interface UpdateForm {
  paid: number;
  netDiscount: number;
  rent: number;
  otherAmount: number;
  bankName: string;
  branchCode: string;
  receiptNo: string;
  remarks: string;
}

@Component({
  selector: 'app-purchase-list',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './purchase-list.html'
})
export class PurchaseListComponent {

  // ---------- FILTERS ----------
  supplierFilterId: number | null = null;
  period: PeriodMode = 'month';
  dateFrom = this.today();
  dateTo = this.today();

  // ---------- STATE ----------
  selectedId: number | null = null;

  isDeleteModalOpen = false;
  isUpdateModalOpen = false;
  isDetailsModalOpen = false;

  updateForm: UpdateForm = this.emptyUpdateForm();

  showPopup = false;
  popupMessage = '';
  popupType: PopupType = 'success';

  // ---------- DATA (local sample, replace with API) ----------
  purchases: PurchaseRecord[] = [
    {
      id: 28, supplierId: 1, supplierName: 'Asad', company: 'Scrap Traders',
      totalAmount: 15400, netDiscount: 0, rent: 0, otherAmount: 0, grandNet: 15400,
      paid: 15400, balance: 0, date: '2026-11-04', time: '11:57', companyInvDate: '2026-11-04',
      purchaser: 'admin', bankName: '', branchCode: '', receiptNo: '', remarks: '', pictureUrl: null,
      items: [
        { barcode: '2001', nameENG: 'Scrap Iron', nameURD: 'لوہا', unit: 'KG', costPrice: 140, quantity: 110, total: 15400 }
      ]
    },
    {
      id: 27, supplierId: 1, supplierName: 'Asad', company: 'Scrap Traders',
      totalAmount: 15400, netDiscount: 0, rent: 0, otherAmount: 0, grandNet: 15400,
      paid: 0, balance: 15400, date: '2026-11-04', time: '11:56', companyInvDate: '2026-11-04',
      purchaser: 'admin', bankName: '', branchCode: '', receiptNo: '', remarks: '', pictureUrl: null,
      items: [
        { barcode: '2001', nameENG: 'Scrap Iron', nameURD: 'لوہا', unit: 'KG', costPrice: 140, quantity: 110, total: 15400 }
      ]
    },
    {
      id: 26, supplierId: 2, supplierName: 'Ayzaz', company: 'Kohat Cement',
      totalAmount: 131400, netDiscount: 1400, rent: 2000, otherAmount: 500, grandNet: 132500,
      paid: 100000, balance: 32500, date: '2026-11-02', time: '15:20', companyInvDate: '2026-11-02',
      purchaser: 'admin', bankName: 'HBL', branchCode: '0231', receiptNo: 'R-1042', remarks: 'Truck delivery', pictureUrl: null,
      items: [
        { barcode: '001', nameENG: 'pakcem01', nameURD: 'پاک سیم', unit: 'KG', costPrice: 1314, quantity: 100, total: 131400 }
      ]
    },
    {
      id: 25, supplierId: 1, supplierName: 'Aurangzeb', company: 'PakCom',
      totalAmount: 6384, netDiscount: 0, rent: 0, otherAmount: 0, grandNet: 6384,
      paid: 6384, balance: 0, date: '2026-10-28', time: '10:05', companyInvDate: '2026-10-28',
      purchaser: 'admin', bankName: '', branchCode: '', receiptNo: '', remarks: '', pictureUrl: null,
      items: [
        { barcode: '1070', nameENG: 'TP ELBOW 32M...', nameURD: '', unit: 'Piece', costPrice: 63.84, quantity: 100, total: 6384 }
      ]
    }
  ];

  filtered: PurchaseRecord[] = [];
  totals = { count: 0, total: 0, paid: 0, balance: 0 };

  constructor() {
    this.applyFilters();
  }

  // ---------- HELPERS ----------
  private today(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private round(v: number): number {
    return Math.round((v + Number.EPSILON) * 100) / 100;
  }

  private num(v: unknown): number {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, n) : 0;
  }

  private money(v: number): string {
    return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v);
  }

  private esc(v: unknown): string {
    return String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  private emptyUpdateForm(): UpdateForm {
    return { paid: 0, netDiscount: 0, rent: 0, otherAmount: 0, bankName: '', branchCode: '', receiptNo: '', remarks: '' };
  }

  getStatus(p: PurchaseRecord): PayStatus {
    if (p.balance <= 0) return 'Paid';
    if (p.paid <= 0) return 'Unpaid';
    return 'Partial';
  }

  get selected(): PurchaseRecord | null {
    return this.purchases.find(p => p.id === this.selectedId) ?? null;
  }

  get supplierOptions(): { id: number; name: string }[] {
    const map = new Map<number, string>();
    this.purchases.forEach(p => map.set(p.supplierId, p.supplierName));
    return Array.from(map, ([id, name]) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name));
  }

  // ---------- FILTERING ----------
  private range(): { from: string; to: string } | null {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');

    switch (this.period) {
      case 'today':
        return { from: this.today(), to: this.today() };
      case 'month':
        return { from: `${y}-${m}-01`, to: `${y}-${m}-31` };
      case 'year':
        return { from: `${y}-01-01`, to: `${y}-12-31` };
      case 'custom': {
        const from = this.dateFrom <= this.dateTo ? this.dateFrom : this.dateTo;
        const to = this.dateFrom <= this.dateTo ? this.dateTo : this.dateFrom;
        return { from, to };
      }
      default:
        return null; // all
    }
  }

  private inRange(): PurchaseRecord[] {
    const r = this.range();
    return this.purchases.filter(p => !r || (p.date >= r.from && p.date <= r.to));
  }

  applyFilters(): void {
    const sid = this.supplierFilterId === null ? null : Number(this.supplierFilterId);

    this.filtered = this.inRange()
      .filter(p => sid === null || p.supplierId === sid)
      .sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time) || b.id - a.id);

    this.totals = {
      count: this.filtered.length,
      total: this.round(this.filtered.reduce((s, p) => s + p.grandNet, 0)),
      paid: this.round(this.filtered.reduce((s, p) => s + p.paid, 0)),
      balance: this.round(this.filtered.reduce((s, p) => s + p.balance, 0))
    };

    if (this.selectedId !== null && !this.filtered.some(p => p.id === this.selectedId)) {
      this.selectedId = null;
    }
  }

  resetFilters(): void {
    this.supplierFilterId = null;
    this.period = 'month';
    this.dateFrom = this.today();
    this.dateTo = this.today();
    this.applyFilters();
  }

  // ---------- SELECTION ----------
  select(p: PurchaseRecord): void {
    this.selectedId = this.selectedId === p.id ? null : p.id;
  }

  /** Arrow up / down moves the selected row. */
  moveSelection(event: Event, step: number): void {
    if (this.isAnyModalOpen() || !this.filtered.length) return;

    event.preventDefault();

    const index = this.filtered.findIndex(p => p.id === this.selectedId);
    const next = index === -1
      ? (step > 0 ? 0 : this.filtered.length - 1)
      : Math.min(Math.max(index + step, 0), this.filtered.length - 1);

    this.selectedId = this.filtered[next].id;
  }

  private isAnyModalOpen(): boolean {
    return this.isDeleteModalOpen || this.isUpdateModalOpen || this.isDetailsModalOpen;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.isUpdateModalOpen = false;
    this.isDetailsModalOpen = false;
  }

  // ---------- REMOVE ----------
  promptRemove(): void {
    if (!this.selected) {
      this.notify('Select a purchase first.', 'warning');
      return;
    }
    this.isDeleteModalOpen = true;
  }

  cancelRemove(): void {
    this.isDeleteModalOpen = false;
  }

  confirmRemove(): void {
    const p = this.selected;
    this.isDeleteModalOpen = false;
    if (!p) return;

    this.purchases = this.purchases.filter(x => x.id !== p.id);
    this.selectedId = null;
    this.applyFilters();

    this.notify(`Purchase #${p.id} removed.`, 'success');
  }

  // ---------- UPDATE ----------
  openUpdate(): void {
    const p = this.selected;
    if (!p) {
      this.notify('Select a purchase first.', 'warning');
      return;
    }

    this.updateForm = {
      paid: p.paid,
      netDiscount: p.netDiscount,
      rent: p.rent,
      otherAmount: p.otherAmount,
      bankName: p.bankName,
      branchCode: p.branchCode,
      receiptNo: p.receiptNo,
      remarks: p.remarks
    };
    this.isUpdateModalOpen = true;
  }

  closeUpdate(): void {
    this.isUpdateModalOpen = false;
  }

  get updateGrandNet(): number {
    const p = this.selected;
    if (!p) return 0;
    const f = this.updateForm;
    return this.round(Math.max(0, p.totalAmount - this.num(f.netDiscount) + this.num(f.rent) + this.num(f.otherAmount)));
  }

  get updateBalance(): number {
    return this.round(this.updateGrandNet - this.num(this.updateForm.paid));
  }

  saveUpdate(): void {
    const p = this.selected;
    if (!p) return;

    const f = this.updateForm;

    if (this.num(f.paid) > this.updateGrandNet) {
      this.notify('Paid amount cannot be more than the Grand Net amount.', 'warning');
      return;
    }

    p.netDiscount = this.num(f.netDiscount);
    p.rent = this.num(f.rent);
    p.otherAmount = this.num(f.otherAmount);
    p.grandNet = this.updateGrandNet;
    p.paid = this.num(f.paid);
    p.balance = this.round(p.grandNet - p.paid);
    p.bankName = f.bankName.trim();
    p.branchCode = f.branchCode.trim();
    p.receiptNo = f.receiptNo.trim();
    p.remarks = f.remarks.trim();

    this.isUpdateModalOpen = false;
    this.applyFilters();

    this.notify(`Purchase #${p.id} updated.`, 'success');
  }

  // ---------- PRODUCT DETAILS ----------
  openDetails(): void {
    if (!this.selected) {
      this.notify('Select a purchase first.', 'warning');
      return;
    }
    this.isDetailsModalOpen = true;
  }

  closeDetails(): void {
    this.isDetailsModalOpen = false;
  }

  // ---------- PRINTING ----------
  private openPrintWindow(title: string, body: string): void {
    const w = window.open('', '_blank', 'width=900,height=700');

    if (!w) {
      this.notify('Allow pop-ups for this site to print.', 'warning');
      return;
    }

    w.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${this.esc(title)}</title>
<style>
  body{font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#111;margin:24px}
  h1{font-size:18px;margin:0 0 4px} p{margin:2px 0;color:#444}
  table{width:100%;border-collapse:collapse;margin-top:14px}
  th,td{border:1px solid #bbb;padding:5px 7px;text-align:left}
  th{background:#eee} td.r,th.r{text-align:right} tfoot td{font-weight:bold;background:#f6f6f6}
</style></head><body>${body}</body></html>`);
    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 250);
  }

  printList(): void {
    if (!this.filtered.length) {
      this.notify('There is nothing to print.', 'warning');
      return;
    }

    const supplier = this.supplierFilterId === null
      ? 'All suppliers'
      : this.supplierOptions.find(s => s.id === Number(this.supplierFilterId))?.name ?? '';

    const rows = this.filtered.map(p => `
      <tr>
        <td>${p.id}</td><td>${this.esc(p.supplierName)}</td><td>${this.esc(p.company)}</td>
        <td>${p.date} ${p.time}</td>
        <td class="r">${this.money(p.grandNet)}</td><td class="r">${this.money(p.paid)}</td>
        <td class="r">${this.money(p.balance)}</td><td>${this.getStatus(p)}</td>
      </tr>`).join('');

    this.openPrintWindow('Purchase List', `
      <h1>Purchase List</h1>
      <p>Supplier: ${this.esc(supplier)}</p>
      <table>
        <thead><tr><th>No</th><th>Supplier</th><th>Company</th><th>Date</th>
          <th class="r">Grand Net</th><th class="r">Paid</th><th class="r">Balance</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><td colspan="4">Total (${this.totals.count})</td>
          <td class="r">${this.money(this.totals.total)}</td>
          <td class="r">${this.money(this.totals.paid)}</td>
          <td class="r">${this.money(this.totals.balance)}</td><td></td></tr></tfoot>
      </table>`);
  }

  printOne(): void {
    const p = this.selected;
    if (!p) {
      this.notify('Select a purchase first.', 'warning');
      return;
    }

    const rows = p.items.map((i, n) => `
      <tr><td>${n + 1}</td><td>${this.esc(i.barcode)}</td><td>${this.esc(i.nameENG)}</td>
        <td>${this.esc(i.unit)}</td><td class="r">${this.money(i.costPrice)}</td>
        <td class="r">${i.quantity}</td><td class="r">${this.money(i.total)}</td></tr>`).join('');

    this.openPrintWindow(`Purchase #${p.id}`, `
      <h1>Purchase #${p.id}</h1>
      <p>Supplier: ${this.esc(p.supplierName)} (${this.esc(p.company)})</p>
      <p>Date: ${p.date} ${p.time} &nbsp; Purchaser: ${this.esc(p.purchaser)}</p>
      <table>
        <thead><tr><th>#</th><th>Barcode</th><th>Product</th><th>Unit</th>
          <th class="r">Cost</th><th class="r">Qty</th><th class="r">Total</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <table style="width:320px;margin-left:auto">
        <tr><td>Total Amount</td><td class="r">${this.money(p.totalAmount)}</td></tr>
        <tr><td>Net Discount</td><td class="r">${this.money(p.netDiscount)}</td></tr>
        <tr><td>Rent</td><td class="r">${this.money(p.rent)}</td></tr>
        <tr><td>Other Amount</td><td class="r">${this.money(p.otherAmount)}</td></tr>
        <tr><td><b>Grand Net</b></td><td class="r"><b>${this.money(p.grandNet)}</b></td></tr>
        <tr><td>Paid</td><td class="r">${this.money(p.paid)}</td></tr>
        <tr><td><b>Balance</b></td><td class="r"><b>${this.money(p.balance)}</b></td></tr>
      </table>
      ${p.remarks ? `<p>Remarks: ${this.esc(p.remarks)}</p>` : ''}`);
  }

  printLedger(): void {
    const sid = this.selected?.supplierId
      ?? (this.supplierFilterId === null ? null : Number(this.supplierFilterId));

    if (sid === null) {
      this.notify('Select a purchase or choose a supplier first.', 'warning');
      return;
    }

    const list = this.inRange()
      .filter(p => p.supplierId === sid)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time) || a.id - b.id);

    if (!list.length) {
      this.notify('No purchases for this supplier in the selected period.', 'warning');
      return;
    }

    let running = 0;
    const rows = list.map(p => {
      running = this.round(running + p.grandNet - p.paid);
      return `<tr><td>${p.date}</td><td>#${p.id}</td>
        <td class="r">${this.money(p.grandNet)}</td><td class="r">${this.money(p.paid)}</td>
        <td class="r">${this.money(running)}</td></tr>`;
    }).join('');

    const name = list[0].supplierName;

    this.openPrintWindow(`Ledger - ${name}`, `
      <h1>Supplier Ledger</h1>
      <p>Supplier: ${this.esc(name)} (${this.esc(list[0].company)})</p>
      <table>
        <thead><tr><th>Date</th><th>Purchase</th><th class="r">Purchase Amount</th>
          <th class="r">Paid</th><th class="r">Running Balance</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><td colspan="4">Balance due</td><td class="r">${this.money(running)}</td></tr></tfoot>
      </table>`);
  }

  // ---------- NOTIFICATIONS ----------
  private notify(message: string, type: PopupType): void {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
