import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterOutlet } from '@angular/router'; // <-- MUST IMPORT THESE

@Component({
  selector: 'app-purchases',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet], // <-- MUST ADD THESE
  templateUrl: './purchases.component.html'
})
export class PurchasesComponent { }
