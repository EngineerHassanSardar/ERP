import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PopupComponent } from '../../shared/popup/popup.component';
import { ConfirmModalComponent } from '../../shared/confirm-modal/confirm-modal.component';

type PopupType = 'success' | 'error' | 'warning';

interface Expense {
  id: number;
  date: string;
  category: string;
  description: string;
  amount: number;
  givenBy: string;
  paidVia: 'Cash' | 'Bank' | 'Cheque' | 'Online';
  otherDetails: string;
}

@Component({
  selector: 'app-expenses',
  standalone: true,
  imports: [CommonModule, FormsModule, PopupComponent, ConfirmModalComponent],
  templateUrl: './expenses.html'
})
export class ExpensesComponent implements OnInit {
  // Layout / UI state
  isLoading = true;
  editingId: number | null = null;
  private originalRow: Expense | null = null;

  // Filters
  filterDate = '';
  filterCategory = '';

  // Form
  form: Omit<Expense, 'id'> = this.emptyForm();

  // Data
  categories = [
    'Salary',
    'Rent',
    'Utilities',
    'Fuel & Transport',
    'Office / Admin',
    'Maintenance',
    'Tax / Govt Fees',
    'Mazdoori',
    'Other'
  ];

  expenses: Expense[] = [
    { id: 1, date: '2026-12-20', category: 'Salary',         description: 'Staff salary — Dec',            amount: 85000, givenBy: 'Admin', paidVia: 'Bank',   otherDetails: 'Batch transfer' },
    { id: 2, date: '2026-12-22', category: 'Rent',           description: 'Shop rent',                     amount: 40000, givenBy: 'Owner', paidVia: 'Cheque', otherDetails: 'Dec' },
    { id: 3, date: '2026-12-24', category: 'Fuel & Transport', description: 'Truck diesel',                 amount: 18500, givenBy: 'Driver 1', paidVia: 'Cash', otherDetails: 'Tank 1' },
    { id: 4, date: '2026-12-25', category: 'Utilities',      description: 'Electricity bill',              amount: 12500, givenBy: 'Office boy', paidVia: 'Online', otherDetails: 'WAPDA' },
    { id: 5, date: '2026-12-25', category: 'Mazdoori',       description: 'Loading mazdoori week 47',      amount: 8000,  givenBy: 'Umar',   paidVia: 'Cash',   otherDetails: '' }
  ];

  nextId = 6;

  // Popup + modal
  showPopup = false;
  popupMessage = '';
  popupType: PopupType = 'success';
  isDeleteModalOpen = false;
  itemToDeleteId: number | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // Skeleton for 400ms — safe with detectChanges
    setTimeout(() => {
      this.isLoading = false;
      this.cdr.detectChanges();
    }, 400);
  }

  // ---------- FORM ----------
  private emptyForm(): Omit<Expense, 'id'> {
    return {
      date: this.today(),
      category: '',
      description: '',
      amount: 0,
      givenBy: '',
      paidVia: 'Cash',
      otherDetails: ''
    };
  }

  resetForm() {
    this.form = this.emptyForm();
  }

  addExpense() {
    if (!this.form.date) { this.notify('Date is required.', 'warning'); return; }
    if (!this.form.category) { this.notify('Category is required.', 'warning'); return; }
    if (!this.form.description.trim()) { this.notify('Description is required.', 'warning'); return; }
    if (!(this.form.amount > 0)) { this.notify('Amount must be greater than 0.', 'warning'); return; }

    this.expenses.unshift({
      id: this.nextId++,
      ...this.form,
      description: this.form.description.trim()
    });

    this.notify('Expense added.', 'success');
    this.resetForm();
  }

  // ---------- EDIT ----------
  toggleRow(e: Expense) {
    if (this.editingId !== null) return;
    this.originalRow = { ...e };
    this.editingId = e.id;
  }

  saveEdit(e: Expense) {
    if (!e.description.trim()) { this.notify('Description is required.', 'warning'); return; }
    if (!(e.amount > 0)) { this.notify('Amount must be greater than 0.', 'warning'); return; }

    this.editingId = null;
    this.originalRow = null;
    this.notify('Expense updated.', 'success');
  }

  cancelEdit() {
    if (this.editingId === null) return;
    if (this.originalRow) {
      const i = this.expenses.findIndex(x => x.id === this.editingId);
      if (i >= 0) this.expenses[i] = { ...this.originalRow };
    }
    this.editingId = null;
    this.originalRow = null;
  }

  focusNext(event: Event) {
    event.preventDefault();
    const target = event.target as HTMLElement;
    const row = target.closest('tr');
    if (!row) return;
    const fields = Array.from(row.querySelectorAll<HTMLElement>('[data-nav]'));
    const index = fields.indexOf(target);
    fields[index + 1]?.focus();
  }

  onLastEnter(event: Event) {
    event.preventDefault();
    const target = event.target as HTMLElement;
    const row = target.closest('tr');
    const id = Number(row?.getAttribute('data-row-id'));
    const e = this.expenses.find(x => x.id === id);
    if (e) this.saveEdit(e);
  }

  // ---------- DELETE ----------
  promptDelete(id: number) {
    this.itemToDeleteId = id;
    this.isDeleteModalOpen = true;
  }

  cancelDelete() {
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  confirmDelete() {
    if (this.itemToDeleteId !== null) {
      this.expenses = this.expenses.filter(x => x.id !== this.itemToDeleteId);
      this.notify('Expense deleted.', 'error');
    }
    this.isDeleteModalOpen = false;
    this.itemToDeleteId = null;
  }

  // ---------- FILTERS ----------
  applyFilters() {
    // filteredExpenses getter handles the logic
  }

  clearFilters() {
    this.filterDate = '';
    this.filterCategory = '';
  }

  get filteredExpenses(): Expense[] {
    let result = this.expenses;
    if (this.filterDate) result = result.filter(e => e.date === this.filterDate);
    if (this.filterCategory) result = result.filter(e => e.category === this.filterCategory);
    return result;
  }

  // ---------- TOTALS ----------
  get totalExpenses(): number {
    return this.expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  }
  get filteredTotal(): number {
    return this.filteredExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  }
  get todayTotal(): number {
    const today = this.today();
    return this.expenses.filter(e => e.date === today).reduce((s, e) => s + (e.amount || 0), 0);
  }
  get monthTotal(): number {
    const monthPrefix = this.today().slice(0, 7);
    return this.expenses.filter(e => e.date.startsWith(monthPrefix)).reduce((s, e) => s + (e.amount || 0), 0);
  }
  get topCategory(): string {
    if (!this.expenses.length) return '-';
    const totals = new Map<string, number>();
    this.expenses.forEach(e => totals.set(e.category, (totals.get(e.category) ?? 0) + e.amount));
    return [...totals.entries()].sort((a, b) => b[1] - a[1])[0][0];
  }

  // ---------- HELPERS ----------
  categoryClass(category: string): string {
    switch (category) {
      case 'Salary':           return 'bg-blue-50 text-blue-700 border border-blue-100';
      case 'Rent':             return 'bg-purple-50 text-purple-700 border border-purple-100';
      case 'Utilities':        return 'bg-amber-50 text-amber-700 border border-amber-100';
      case 'Fuel & Transport': return 'bg-rose-50 text-rose-700 border border-rose-100';
      case 'Office / Admin':   return 'bg-slate-100 text-slate-700 border border-slate-200';
      case 'Maintenance':      return 'bg-teal-50 text-teal-700 border border-teal-100';
      case 'Tax / Govt Fees':  return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
      case 'Mazdoori':         return 'bg-orange-50 text-orange-700 border border-orange-100';
      default:                 return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  }

  private today(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  private notify(message: string, type: PopupType) {
    this.popupMessage = message;
    this.popupType = type;
    this.showPopup = true;
  }
}
