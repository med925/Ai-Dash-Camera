import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  currentImageIndex = 0;
  private intervalId: any;
  private isCarouselPaused = false;

  displayCount: number = 40000;

  // Carrousel visuel du hero (titre fixe à droite) — 5 visuels
  carouselImages = [
    { url: 'assets/hero-fleet-cabin.jpg',    alt: 'Vue cabine d\u2019une flotte connect\u00e9e \u00e9quip\u00e9e de la MF2' },
    { url: 'assets/hero-fleet-road.jpg',     alt: 'Flotte de v\u00e9hicules utilitaires et poids lourd sur autoroute' },
    { url: 'assets/hero-adas-night.jpg',     alt: 'D\u00e9tection ADAS de nuit par la MF2 : tramway, voiture et pi\u00e9tons' },
    { url: 'assets/hero-driver-pro.jpg',     alt: 'Conducteur professionnel \u00e9quip\u00e9 de la dashcam MF2' },
    { url: 'assets/hero-insurance-dash.jpg', alt: 'Analyse du risque flotte pour les assureurs' },
  ];

  get currentSlide() {
    return this.carouselImages[this.currentImageIndex];
  }

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.fragment.subscribe(frag => {
      if (!frag) {
        window.scrollTo(0, 0);
      }
    });
    this.startCarousel();
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private startCarousel() {
    this.intervalId = setInterval(() => {
      if (!this.isCarouselPaused) {
        this.currentImageIndex = (this.currentImageIndex + 1) % this.carouselImages.length;
      }
    }, 5000);
  }

  pauseCarousel() { this.isCarouselPaused = true; }
  resumeCarousel() { this.isCarouselPaused = false; }
  nextSlide() { this.currentImageIndex = (this.currentImageIndex + 1) % this.carouselImages.length; }
}
