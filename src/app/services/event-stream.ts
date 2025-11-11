import { Injectable } from '@angular/core';
import { Observable, interval, forkJoin, of } from 'rxjs';
import { map, switchMap, takeWhile, catchError, mergeMap } from 'rxjs/operators';
import * as trip1 from './../../assets/data/trip_1_cross_country.json';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EventStream {
   private dataPaths = [
    'assets/data/trip_1_cross_country.json',
    'assets/data/trip_2_urban_dense.json',
    'assets/data/trip_3_mountain_cancelled.json',
    'assets/data/trip_4_southern_technical.json',
    'assets/data/trip_5_regional_logistics.json'
  ];

  constructor(private http: HttpClient) {}

  /** 🚀 Simulate all trips in real time */
  simulateAllTrips(speedMultiplier: number = 1): Observable<any> {
    return forkJoin(this.dataPaths.map(path => this.http.get<any[]>(path))).pipe(
      // merge all trip data into one big array
      map(allTrips => allTrips.flat()),
      // sort events by timestamp (across all trips)
      map(events =>
        events.sort(
          (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
        )
      ),
      // emit events one by one to simulate real time
      switchMap(sortedEvents => {
        let index = 0;
        return interval(500 / speedMultiplier).pipe(
          map(() => sortedEvents[index++]),
          takeWhile(event => !!event)
        );
      })
    );
  }
}
