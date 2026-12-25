import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loader.component.html', // <-- MUST MATCH
  styleUrls: ['./loader.component.css']    // <-- MUST MATCH
})
export class LoaderComponent {
  @Input() isLoading: boolean = false;
  @Input() text: string = 'Loading...';
  @Input() overlay: boolean = false;
}
