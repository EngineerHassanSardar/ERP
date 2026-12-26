import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="visible"
         class="fixed bottom-6 right-6 z-[100] flex max-w-sm items-start gap-3 rounded-xl border bg-white px-4 py-3 shadow-2xl animate-toast-in"
         [ngClass]="{
           'border-emerald-200': type === 'success',
           'border-rose-200':    type === 'error',
           'border-amber-200':   type === 'warning'
         }">
      <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
           [ngClass]="{
             'bg-emerald-50 text-emerald-600': type === 'success',
             'bg-rose-50 text-rose-600':       type === 'error',
             'bg-amber-50 text-amber-600':     type === 'warning'
           }">
        <i class="fa-solid text-sm"
           [ngClass]="{
             'fa-circle-check':       type === 'success',
             'fa-circle-exclamation': type === 'error',
             'fa-triangle-exclamation': type === 'warning'
           }"></i>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold text-slate-800">{{ message }}</p>
        <p *ngIf="sub" class="mt-0.5 text-xs text-slate-500">{{ sub }}</p>
      </div>
      <button (click)="close()" class="text-slate-400 hover:text-slate-600">
        <i class="fa-solid fa-xmark text-xs"></i>
      </button>
    </div>
  `,
  styles: [`
    @keyframes toastIn {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    .animate-toast-in { animation: toastIn 220ms ease-out; }
  `]
})
export class ToastComponent {
  @Input() visible = false;
  @Input() message = '';
  @Input() sub = '';
  @Input() type: 'success' | 'error' | 'warning' = 'success';

  close() { this.visible = false; }
}
