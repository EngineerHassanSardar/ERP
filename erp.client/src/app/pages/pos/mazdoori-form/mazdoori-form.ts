import { Component, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mazdoori-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mazdoori-form.html',
  styleUrls: ['./mazdoori-form.css']
})
export class MazdooriFormComponent {
  @Input() isOpen = false;
  @Output() closed = new EventEmitter<void>();
  @Output() saved = new EventEmitter<any>();

  loadingMazdoor = '';
  loadingCustomerPrice = 0;
  loadingActualPrice = 0;
  unLoadingMazdoor = '';
  unLoadingCustomerPrice = 0;
  unLoadingActualPrice = 0;

  submitted = false;

  mazdoorList = ['Gul Khan', 'Rehman', 'Sher Ali', 'Umar', 'Nangyal'];

  get loadingMargin(): number {
    return (this.loadingCustomerPrice || 0) - (this.loadingActualPrice || 0);
  }

  get unLoadingMargin(): number {
    return (this.unLoadingCustomerPrice || 0) - (this.unLoadingActualPrice || 0);
  }

  get customerTotal(): number {
    return (this.loadingCustomerPrice || 0) + (this.unLoadingCustomerPrice || 0);
  }

  get hasAnyMazdoor(): boolean {
    return !!this.loadingMazdoor || !!this.unLoadingMazdoor;
  }

  get loadingError(): string {
    return this.sectionError(this.loadingMazdoor, this.loadingCustomerPrice, this.loadingActualPrice);
  }

  get unLoadingError(): string {
    return this.sectionError(this.unLoadingMazdoor, this.unLoadingCustomerPrice, this.unLoadingActualPrice);
  }

  private sectionError(mazdoor: string, customerPrice: number, actualPrice: number): string {
    if (!mazdoor) return '';
    if (!(customerPrice > 0)) return 'Enter the customer price.';
    if (actualPrice < 0) return 'Actual price cannot be negative.';
    return '';
  }

  save() {
    this.submitted = true;
    if (!this.hasAnyMazdoor || this.loadingError || this.unLoadingError) return;

    this.saved.emit({
      loadingMazdoor: this.loadingMazdoor,
      loadingCustomerPrice: this.loadingCustomerPrice,
      loadingActualPrice: this.loadingActualPrice,
      unLoadingMazdoor: this.unLoadingMazdoor,
      unLoadingCustomerPrice: this.unLoadingCustomerPrice,
      unLoadingActualPrice: this.unLoadingActualPrice
    });
    this.reset();
    this.isOpen = false;
  }

  close() {
    this.closed.emit();
    this.reset();
    this.isOpen = false;
  }

  onBackdropClick(event: MouseEvent) {
    if (event.target === event.currentTarget) this.close();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isOpen) this.close();
  }

  private reset() {
    this.loadingMazdoor = '';
    this.loadingCustomerPrice = 0;
    this.loadingActualPrice = 0;
    this.unLoadingMazdoor = '';
    this.unLoadingCustomerPrice = 0;
    this.unLoadingActualPrice = 0;
    this.submitted = false;
  }
}
