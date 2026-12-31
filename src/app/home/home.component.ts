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

  carouselImages = [
    {
      url: 'assets/hero-adas-street.jpg',
      alt: 'Détection ADAS en temps réel : piétons, véhicules et franchissement de ligne',
      titleKey: 'HOME.SAFETY_SLIDE_1_TITLE',
      textKey: 'HOME.SAFETY_SLIDE_1_TEXT'
    },
    {
      url: 'assets/hero-driver.jpg',
      alt: 'Conducteur équipé de la dashcam IA MF2 (mode boîte noire, conforme RGPD)',
      titleKey: 'HOME.SAFETY_SLIDE_2_TITLE',
      textKey: 'HOME.SAFETY_SLIDE_2_TEXT'
    },
    {
      url: 'assets/hero-insurance.jpg',
      alt: 'Données exploitables pour flottes et assureurs : scoring et analyse du risque',
      titleKey: 'HOME.SAFETY_SLIDE_3_TITLE',
      textKey: 'HOME.SAFETY_SLIDE_3_TEXT'
    },
    {
      url: 'assets/hero-fleet-cabin.jpg',
      alt: 'Une seule IA embarquée pour tous les métiers de la mobilité',
      titleKey: 'HOME.SAFETY_SLIDE_4_TITLE',
      textKey: 'HOME.SAFETY_SLIDE_4_TEXT'
    },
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
    }, 3000);
  }

  pauseCarousel() {
    this.isCarouselPaused = true;
  }

  resumeCarousel() {
    this.isCarouselPaused = false;
  }

  nextSlide() {
    this.currentImageIndex = (this.currentImageIndex + 1) % this.carouselImages.length;
  }

}