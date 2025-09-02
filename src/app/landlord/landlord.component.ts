import { Component } from '@angular/core';

@Component({
  selector: 'app-landlord',
  standalone: true,
  template: `
  <div class="container py-4">
    <h2>Landlord Dashboard</h2>
    <p class="text-muted">Manage listings, view inquiries and accept tenants.</p>
  </div>
  `
})
export class LandlordComponent {}
