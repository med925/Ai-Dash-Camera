import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit, OnDestroy {

  module1Icons = ['fa-stop', 'fa-car-burst', 'fa-route', 'fa-arrows-left-right', 'fa-traffic-light'];
  module2Icons = ['fa-face-tired', 'fa-mobile-screen', 'fa-moon', 'fa-smoking', 'fa-user-shield'];
  coreGeoIcons = ['fa-location-dot', 'fa-gauge-high', 'fa-gas-pump', 'fa-clock', 'fa-route', 'fa-map-pin', 'fa-database'];
  coreScoringIcons = ['fa-user-check', 'fa-chart-line', 'fa-ranking-star', 'fa-comments'];
  coreCabinIcons = ['fa-box', 'fa-user', 'fa-video', 'fa-clipboard-check'];

  // Carrousel produit (bandeau ADAS / DMS / télématique)
  carIndex = 0;
  private carTimer: any;
  private carPaused = false;
  carSlides = [
    { url: 'assets/car-adas.jpg',       alt: 'ADAS — système d\u2019aide à la conduite', kKey: 'PRODUCTS.CAR_1_K', tKey: 'PRODUCTS.CAR_1_T', dKey: 'PRODUCTS.CAR_1_D' },
    { url: 'assets/car-adas-rue.jpg',   alt: 'ADAS en conditions réelles',               kKey: 'PRODUCTS.CAR_2_K', tKey: 'PRODUCTS.CAR_2_T', dKey: 'PRODUCTS.CAR_2_D' },
    { url: 'assets/car-dms.jpg',        alt: 'DMS — surveillance du conducteur',          kKey: 'PRODUCTS.CAR_3_K', tKey: 'PRODUCTS.CAR_3_T', dKey: 'PRODUCTS.CAR_3_D' },
    { url: 'assets/car-dms-cabine.jpg', alt: 'DMS en cabine',                             kKey: 'PRODUCTS.CAR_4_K', tKey: 'PRODUCTS.CAR_4_T', dKey: 'PRODUCTS.CAR_4_D' },
    { url: 'assets/car-flotte.jpg',     alt: 'Flotte connectée',                          kKey: 'PRODUCTS.CAR_5_K', tKey: 'PRODUCTS.CAR_5_T', dKey: 'PRODUCTS.CAR_5_D' },
  ];

  ngOnInit() { this.startCar(); }
  ngOnDestroy() { if (this.carTimer) clearInterval(this.carTimer); }
  private startCar() {
    this.carTimer = setInterval(() => { if (!this.carPaused) this.carIndex = (this.carIndex + 1) % this.carSlides.length; }, 5000);
  }
  carGo(n: number) { this.carIndex = (n + this.carSlides.length) % this.carSlides.length; }
  carPause() { this.carPaused = true; }
  carResume() { this.carPaused = false; }
}
