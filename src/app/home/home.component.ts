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

  // Carrousel du hero — image + contenu écrit synchronisés (5 slides)
  slides = [
    { url: 'assets/hero-fleet-cabin.jpg',    alt: 'Vue cabine d\u2019une flotte connect\u00e9e \u00e9quip\u00e9e de la MF2',            t: 'HOME.HS1_T', a: 'HOME.HS1_A', lead: 'HOME.HERO_LEAD' },
    { url: 'assets/hero-adas-night.jpg',     alt: 'D\u00e9tection ADAS de nuit par la MF2 : tramway, voiture et pi\u00e9tons',       t: 'HOME.HS2_T', a: 'HOME.HS2_A', lead: 'HOME.SAFETY_SLIDE_1_TEXT' },
    { url: 'assets/hero-fleet-road.jpg',     alt: 'Flotte de v\u00e9hicules utilitaires et poids lourd sur autoroute',             t: 'HOME.HS3_T', a: 'HOME.HS3_A', lead: 'HOME.SAFETY_SLIDE_2_TEXT' },
    { url: 'assets/hero-insurance-dash.jpg', alt: 'Analyse du risque flotte pour les assureurs',                                  t: 'HOME.HS4_T', a: 'HOME.HS4_A', lead: 'HOME.SAFETY_SLIDE_3_TEXT' },
    { url: 'assets/hero-driver-pro.jpg',     alt: 'Conducteur professionnel \u00e9quip\u00e9 de la dashcam MF2',                    t: 'HOME.HS5_T', a: 'HOME.HS5_A', lead: 'HOME.SAFETY_SLIDE_4_TEXT' },
  ];

  get currentSlide() {
    return this.slides[this.currentImageIndex];
  }

  goToSlide(i: number) {
    this.currentImageIndex = i;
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
        this.currentImageIndex = (this.currentImageIndex + 1) % this.slides.length;
      }
    }, 5000);
  }

  pauseCarousel() { this.isCarouselPaused = true; }
  resumeCarousel() { this.isCarouselPaused = false; }
  nextSlide() { this.currentImageIndex = (this.currentImageIndex + 1) % this.slides.length; }
}
