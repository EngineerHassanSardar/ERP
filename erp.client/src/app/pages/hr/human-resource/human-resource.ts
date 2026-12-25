import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-human-resource',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './human-resource.html'
})
export class HumanResourceComponent {}
