import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-action-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './action-button.html'
})
export class ActionButtonComponent {
  @Input() type: 'edit' | 'delete' | 'save' | 'cancel' | 'add' = 'edit';
  @Input() label: string = '';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;

  @Output() clicked = new EventEmitter<void>();

  get iconClass(): string {
    switch (this.type) {
      case 'edit': return 'fa-pen';
      case 'delete': return 'fa-trash';
      case 'save': return 'fa-check';
      case 'cancel': return 'fa-xmark';
      case 'add': return 'fa-plus';
      default: return 'fa-circle';
    }
  }

  get colorClass(): string {
    switch (this.type) {
      case 'edit': return 'text-slate-600 bg-white border border-slate-300 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300';
      case 'delete': return 'text-slate-600 bg-white border border-slate-300 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-300';
      case 'save': return 'text-white bg-blue-600 hover:bg-blue-700 border border-blue-600 shadow-sm';
      case 'cancel': return 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-50';
      case 'add': return 'text-white bg-emerald-600 hover:bg-emerald-700 border border-emerald-600 shadow-sm';
      default: return 'text-slate-600';
    }
  }

  onClick() {
    if (!this.disabled && !this.loading) {
      this.clicked.emit();
    }
  }
}
