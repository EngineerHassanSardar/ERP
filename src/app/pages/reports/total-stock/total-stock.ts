import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../../shared/report.service';

@Component({
  selector: 'app-total-stock',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './total-stock.html',
  styleUrls: ['./total-stock.css']
})
export class TotalStockComponent implements OnInit {
  summary: any = {};

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.summary = this.reportService.getTotalStockSummary();
  }
}
