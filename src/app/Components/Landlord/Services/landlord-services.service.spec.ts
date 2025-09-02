import { TestBed } from '@angular/core/testing';

import { LandlordServicesService } from './landlord-services.service';

describe('LandlordServicesService', () => {
  let service: LandlordServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LandlordServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
