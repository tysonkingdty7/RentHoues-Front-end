import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
  <header class="bg-primary text-white py-5 mb-4">
    <div class="container text-center">
      <h1 class="display-5 fw-bold">Find your next home</h1>
      <p class="lead">Search, compare and rent beautiful houses easily.</p>
      <div class="d-flex justify-content-center mt-4">
        <a routerLink="/renter" class="btn btn-light btn-lg me-2">I'm a Renter</a>
        <a routerLink="/landlord" class="btn btn-outline-light btn-lg">I'm a Landlord</a>
      </div>
    </div>
  </header>

  <section class="container">
    <div class="row g-4">
      <div class="col-md-4" *ngFor="let card of cards">
        <div class="card h-100 shadow-sm">
          <img [src]="card.img" class="card-img-top" alt="..." />
          <div class="card-body">
            <h5 class="card-title">{{ card.title }}</h5>
            <p class="card-text">{{ card.desc }}</p>
          </div>
          <div class="card-footer bg-transparent border-top-0">
            <div class="d-flex justify-content-between align-items-center">
              <div class="fw-bold text-primary">{{ card.price }}</div>
              <a class="btn btn-sm btn-primary" [routerLink]="['/renter']">View</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="container my-5">
    <div class="row align-items-center">
      <div class="col-md-6">
        <h2 class="fw-bold">Easy renting for everyone</h2>
        <p class="text-muted">We connect renters with trusted landlords and provide tools to manage listings, bookings and payments.</p>
        <a routerLink="/admin" class="btn btn-outline-primary">Learn how RentHoues works</a>
      </div>
      <div class="col-md-6">
        <div class="p-4 bg-light rounded shadow-sm">
          <h5 class="mb-3">Quick search</h5>
          <form class="row g-2">
            <div class="col-12 col-md-6"><input class="form-control" placeholder="City or ZIP" /></div>
            <div class="col-12 col-md-4"><input class="form-control" placeholder="Min budget" /></div>
            <div class="col-12 col-md-2"><button class="btn btn-primary w-100">Search</button></div>
          </form>
        </div>
      </div>
    </div>
  </section>

  <section class="bg-light py-5">
    <div class="container text-center">
      <h3 class="fw-bold">Trusted by thousands</h3>
      <p class="text-muted">Real people, real reviews.</p>
    </div>
  </section>
  `,
  styles: [``]
})
export class HomeComponent {
  cards = [
    { img: 'https://picsum.photos/seed/1/600/300', title: 'Cozy family house', desc: '3 beds • 2 baths • 1500 sq ft', price: '$1,200/mo' },
    { img: 'https://picsum.photos/seed/2/600/300', title: 'Modern city apartment', desc: '2 beds • 1 bath • 900 sq ft', price: '$950/mo' },
    { img: 'https://picsum.photos/seed/3/600/300', title: 'Quiet suburban home', desc: '4 beds • 3 baths • 2200 sq ft', price: '$1,800/mo' }
  ];
}
