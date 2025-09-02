import { TestBed } from '@angular/core/testing';

import { TenantservicesService } from './tenantservices.service';

describe('TenantservicesService', () => {
  let service: TenantservicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TenantservicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
