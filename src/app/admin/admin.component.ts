import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  template: `
  <div class="container py-4">
    <h2>Admin Panel</h2>
    <p class="text-muted">Manage users, verify listings and monitor activity.</p>
  </div>
  `
})
export class AdminComponent {}
