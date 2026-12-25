import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-popup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popup.component.html'
})
export class PopupComponent implements OnChanges {
  @Input() isOpen: boolean = false;
  @Input() message: string = 'Operation successful!';
  @Input() type: 'success' | 'error' | 'warning' = 'success';
  @Input() autoClose: boolean = true;

  @Output() closed = new EventEmitter<void>();

  // Listen for changes to 'isOpen' to trigger the auto-close timer
  ngOnChanges(changes: SimpleChanges) {
    if (changes['isOpen'] && this.isOpen && this.autoClose) {
      setTimeout(() => {
        this.close();
      }, 3000); // Closes after 3 seconds
    }
  }

  close() {
    this.isOpen = false;
    this.closed.emit();
  }
}
