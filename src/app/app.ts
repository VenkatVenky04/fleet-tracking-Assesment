import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EventStream } from './services/event-stream';
import { Header } from './header/header';
import { FleetSummary } from './fleet-summary/fleet-summary';
import { TripList } from './trip-list/trip-list';
import { TripDetail } from './trip-detail/trip-detail';


@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    Header,
    FleetSummary,
    TripList,
    TripDetail
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  trips = [
    { name: 'Cross Country', vehicle: 'VH_001', status: 'Pending', progress: 0, events: 0 },
    { name: 'Urban Dense', vehicle: 'VH_002', status: 'Pending', progress: 0, events: 0 },
    { name: 'Mountain Cancelled', vehicle: 'VH_003', status: 'Pending', progress: 0, events: 0 },
    { name: 'Southern Technical', vehicle: 'VH_004', status: 'Pending', progress: 0, events: 0 },
    { name: 'Regional Logistics', vehicle: 'VH_005', status: 'Pending', progress: 0, events: 0 },
  ];

  fleetSummary = {
    totalTrips: 5,
    activeTrips: 0,
    completed: 0,
    cancelled: 0,
    overspeed: 0,
    lowFuel: 0,
  };

  speed = 1;
  selectedTrip: any = null;

  constructor(private eventStream: EventStream) {}

  ngOnInit() {
    this.startSimulation();
  }

  setSpeed(newSpeed: number) {
    this.speed = newSpeed;
    this.startSimulation();
  }

  startSimulation() {
    this.eventStream.simulateAllTrips(this.speed).subscribe({
      next: (event) => this.processEvent(event),
      error: (err) => console.error('Stream error', err),
    });
  }

  processEvent(event: any) {
    if (!event?.vehicle_id) return;
    const trip = this.trips.find((t) => t.vehicle === event.vehicle_id);
    if (!trip) return;

    trip.events++;

    switch (event.event_type) {
      case 'trip_started':
        trip.status = 'In Progress';
        break;
      case 'trip_completed':
        trip.status = 'Completed';
        trip.progress = 100;
        break;
      case 'trip_cancelled':
        trip.status = 'Cancelled';
        break;
      case 'location_ping':
        trip.progress = Math.min(trip.progress + Math.random() * 2, 100);
        break;
      case 'speed_violation':
        this.fleetSummary.overspeed++;
        break;
      case 'fuel_level_low':
        this.fleetSummary.lowFuel++;
        break;
    }

    this.recalculateFleetSummary();
  }

  recalculateFleetSummary() {
    const totalTrips = this.trips.length;
    const activeTrips = this.trips.filter((t) => t.status === 'In Progress').length;
    const completed = this.trips.filter((t) => t.status === 'Completed').length;
    const cancelled = this.trips.filter((t) => t.status === 'Cancelled').length;
    const { overspeed, lowFuel } = this.fleetSummary;

    this.fleetSummary = { totalTrips, activeTrips, completed, cancelled, overspeed, lowFuel };
  }

}
