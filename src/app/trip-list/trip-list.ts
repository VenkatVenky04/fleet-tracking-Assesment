import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-trip-list',
  imports: [CommonModule],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.scss',
})
export class TripList {
@Input() trips: any[] = [];
 @Output() selectTrip = new EventEmitter<any>();
}
