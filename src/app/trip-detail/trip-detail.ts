import { CommonModule } from '@angular/common';
import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import * as L from 'leaflet';

@Component({
  selector: 'app-trip-detail',
  imports: [CommonModule],
  templateUrl: './trip-detail.html',
  styleUrl: './trip-detail.scss',
})
export class TripDetail implements OnChanges {
  @Input() allTrips: any[] = []; // all trips from AppComponent
  map!: L.Map;
  markers: Record<string, L.Marker> = {};

  ngAfterViewInit() {
    this.map = L.map('map').setView([37.77, -122.41], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18
    }).addTo(this.map);
  }

  ngOnChanges(changes: SimpleChanges) {
    if (this.map && this.allTrips?.length) {
      this.updateMarkers();
    }
  }

  updateMarkers() {
    for (const trip of this.allTrips) {
      const ev = trip.latestEvent;
      if (!ev?.location) continue;

      const { lat, lng } = ev.location;
      const color = this.getColor(trip.vehicle);

      // create or move marker
      if (this.markers[trip.vehicle]) {
        this.markers[trip.vehicle].setLatLng([lat, lng]);
      } else {
        const icon = L.divIcon({
          className: 'vehicle-marker',
          html: `<div style="background:${color};width:14px;height:14px;border-radius:50%;border:2px solid white;"></div>`
        });
        this.markers[trip.vehicle] = L.marker([lat, lng], { icon })
          .addTo(this.map)
          .bindTooltip(trip.name);
      }
    }

    // auto-fit map to all markers
    const group = L.featureGroup(Object.values(this.markers));
    if (Object.keys(this.markers).length > 1)
      this.map.fitBounds(group.getBounds().pad(0.2));
  }

  getColor(vehicle: string): string {
    const palette = ['#1976d2', '#d32f2f', '#388e3c', '#fbc02d', '#8e24aa'];
    const idx = parseInt(vehicle.split('_')[1]) % palette.length;
    return palette[idx];
  }
}
