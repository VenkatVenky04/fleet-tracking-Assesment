import { TestBed } from '@angular/core/testing';

import { EventStream } from './event-stream';

describe('EventStream', () => {
  let service: EventStream;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EventStream);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
