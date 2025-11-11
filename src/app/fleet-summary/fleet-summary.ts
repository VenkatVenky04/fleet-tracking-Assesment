import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-fleet-summary',
  imports: [CommonModule, MatCardModule],
  templateUrl: './fleet-summary.html',
  styleUrl: './fleet-summary.scss',
})
export class FleetSummary {
@Input() summary: any;
summaryList: any[] = [];

  ngOnChanges() {
    this.summaryList = [
      { label: 'Total Trips', value: this.summary?.total },
      { label: 'Active Trips', value: this.summary?.active },
      { label: 'Completed', value: this.summary.completed },
      { label: 'Cancelled', value: this.summary.cancelled },
      { label: 'Overspeed Events', value: this.summary.overspeed },
      { label: 'Low Fuel Alerts', value: this.summary.lowFuel }
    ];
  }
}
