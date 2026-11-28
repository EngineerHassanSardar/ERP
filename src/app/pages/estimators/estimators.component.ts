import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PopupComponent } from '../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../shared/confirm-modal/confirm-modal.component';

type PopupType = 'success' | 'error' | 'warning';

interface EstimateForm {
  productName: string;

  cementType: string;
  cementQty: number;     // bags
  cementPrice: number;   // per bag

  khaka: string;
  khakaPrice: number;
  khakaQty: number;      // Sancra

  chips: string;
  chipsPrice: number;
  chipsQty: number;      // Sancra

  blocksPerBag: number;
  mazdoor: string;
  dihari: number;
  otherAmount: number;

  salePrice: number;
}

interface EstimateRecord extends EstimateForm {
  id: number;
  category: string;
  subCategory: string;
  cementTotal: number;
  khakaTotal: number;
  chipsTotal: number;
  totalBlocks: number;
  totalAmount: number;
  costPerBlock: number;
}

@Component({
  selector: 'app-estimators',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './estimators.component.html'
})
export class EstimatorsComponent {

  @ViewChild('scrollArea') scrollArea?: ElementRef<HTMLElement>;

  // ---------- STATE ----------
  form: EstimateForm = this.emptyForm();
  editingId: number | null = null;   // null = new estimate

  isDeleteModalOpen = false;

  showPopup = false;
  popupMessage = '';
  popupType: PopupType = 'success';

  // ---------- LOOKUPS (replace with API) ----------
  cementTypes = ['pakcem', 'Kohat Cement', 'Lucky Cement', 'Fauji Cement'];
  khakaTypes = ['khaka Palai', 'khaka Sand', 'khaka Crush'];
  chipsTypes = ['Chips', 'Chips 3/4', 'Chips 1/2'];
  mazdoors = ['Gul Khan', 'Rehman', 'Sher Ali'];

  // ---------- DATA (local sample) ----------
  estimates: EstimateRecord[] = [
    {
      id: 5,
      category: 'Block',
      subCategory: 'Block',
      productName: 'block 4"',
      cementType: 'pakcem',
      cementQty: 10,
      cementPrice: 1540,
      cementTotal: 15400,
      khaka: 'khaka Palai',
      khakaPrice: 2650,
      khakaQty: 0.095,
      khakaTotal: 251.75,
      chips: 'Chips',
      chipsPrice: 1500,
      chipsQty: 0.2,
      chipsTotal: 300,
      blocksPerBag: 80,
      totalBlocks: 800,
      mazdoor: 'Gul Khan',
      dihari: 3000,
      otherAmount: 0,
      totalAmount: 18951.75,
      costPerBlock: 23.69,
      salePrice: 30
    }
  ];

  // ---------- HELPERS ----------
  private emptyForm(): EstimateForm {
    return {
      productName: '',
      cementType: '',
      cementQty: 0,
      cementPrice: 0,
      khaka: '',
      khakaPrice: 0,
      khakaQty: 0,
      chips: '',
      chipsPrice: 0,
      chipsQty: 0,
      blocksPerBag: 0,
      mazdoor: '',
      dihari: 0,
      otherAmount: 0,
      salePrice: 0
    };
  }

  private num(v: unknown): number {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, n) : 0;
  }

  private round(v: number): number {
    return Math.round((v + Number.EPSILON) * 100) / 100;
  }

  // ---------- LIVE CALCULATIONS ----------
  get cementTotal(): number {
    return this.round(this.num(this.form.cementQty) * this.num(this.form.cementPrice));
  }

  get khakaTotal(): number {
    return this.round(this.num(this.form.khakaQty) * this.num(this.form.khakaPrice));
  }

  get chipsTotal(): number {
    return this.round(this.num(this.form.chipsQty) * this.num(this.form.chipsPrice));
  }

  get materialsTotal(): number {
    return this.round(this.cementTotal + this.khakaTotal + this.chipsTotal);
  }

  get totalBlocks(): number {
    return Math.round(this.num(this.form.cementQty) * this.num(this.form.blocksPerBag));
  }

  get totalAmount(): number {
    return this.round(
      this.materialsTotal + this.num(this.form.dihari) + this.num(this.form.otherAmount)
    );
  }

  get costPerBlock(): number {
    return this.totalBlocks > 0 ? this.round(this.totalAmount / this.totalBlocks) : 0;
  }

  get profitPerBlock(): number {
    return this.round(this.num(this.form.salePrice) - this.costPerBlock);
  }

  get totalProfit(): number {
    return this.round(this.profitPerBlock * this.totalBlocks);
  }

  // ---------- KEYBOARD ----------
  /** Enter moves to the next field of the form. */
  focusNext(event: Event): void {
    event.preventDefault();

    const target = event.target as HTMLElement;
    const root = target.closest('[data-form]');
    if (!root) return;

    const fields = Array.from(root.querySelectorAll<HTMLElement>('[data-nav]'));
    fields[fields.indexOf(target) + 1]?.focus();
  }

  selectAll(event: Event): void {
    (event.target as HTMLInputElement).select();
  }

  /** Enter on the last field saves the estimate. */
  onLastEnter(event: Event): void {
    event.preventDefault();
    this.save();
  }

  // ---------- SAVE ----------
  save(): void {
    const f = this.form;

    if (!f.productName.trim()) {
      this.notify('Product name is required.', 'warning');
      return;
    }

    if (this.num(f.cementQty) <= 0) {
      this.notify('Enter the cement quantity (bags).', 'warning');
      return;
    }

    if (this.num(f.blocksPerBag) <= 0) {
      this.notify('Enter how many blocks one bag makes.', 'warning');
      return;
    }

    const base = {
      ...f,
      productName: f.productName.trim(),
      cementQty: this.num(f.cementQty),
      cementPrice: this.num(f.cementPrice),
      khakaPrice: this.num(f.khakaPrice),
      khakaQty: this.num(f.khakaQty),
      chipsPrice: this.num(f.chipsPrice),
      chipsQty: this.num(f.chipsQty),
      blocksPerBag: this.num(f.blocksPerBag),
      dihari: this.num(f.dihari),
      otherAmount: this.num(f.otherAmount),
      salePrice: this.num(f.salePrice),
      category: 'Block',
      subCategory: 'Block',
      cementTotal: this.cementTotal,
      khakaTotal: this.khakaTotal,
      chipsTotal: this.chipsTotal,
      totalBlocks: this.totalBlocks,
      totalAmount: this.totalAmount,
      costPerBlock: this.costPerBlock
    };

    if (this.editingId !== null) {
      const id = this.editingId;
      this.estimates = this.estimates.map(e => (e.id === id ? { ...base, id } : e));
      this.notify(`Estimate #${id} updated.`, 'success');
    } else {
      const id = this.estimates.length ? Math.max(...this.estimates.map(e => e.id)) + 1 : 1;
      this.estimates = [...this.estimates, { ...base, id }];
      this.notify(`Estimate #${id} saved.`, 'success');
    }

    this.startNew();
  }

  // ---------- NEW / EDIT ----------
  startNew(): void {
    this.form = this.emptyForm();
    this.editingId = null;
  }

  edit(record: EstimateRecord): void {
    this.editingId = record.id;

    this.form = {
      productName: record.productName,
      cementType: record.cementType,
      cementQty: record.cementQty,
      cementPrice: record.cementPrice,
      khaka: record.khaka,
      khakaPrice: record.khakaPrice,
      khakaQty: record.khakaQty,
      chips: record.chips,
      chipsPrice: record.chipsPrice,
      chipsQty: record.chipsQty,
      blocksPerBag: record.blocksPerBag,
      mazdoor: record.mazdoor,
      dihari: record.dihari,
      otherAmount: record.otherAmount,
      salePrice: record.salePrice
    };

    this.scrollArea?.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- DELETE ----------
  promptDelete(): void {
    if (this.editingId === null) {
      this.notify('Click an estimate in the list first.', 'warning');
      return;
    }
    this.isDeleteModalOpen = true;
  }

  promptDeleteRow(record: EstimateRecord, event: Event): void {
    event.stopPropagation();
    this.edit(record);
    this.isDeleteModalOpen = true;
  }

  cancelDelete(): void {
    this.isDeleteModalOpen = false;
  }

  confirmDelete(): void {
    const id = this.editingId;
    this.isDeleteModalOpen = false;
    if (id === null) return;

    this.estimates = this.estimates.filter(e => e.id !== id);
    this.startNew();
    this.notify(`Estimate #${id} deleted.`, 'success');
  }

  // ---------- NOTIFICATIONS ----------
  private notify(message: string, type: PopupType): void {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
