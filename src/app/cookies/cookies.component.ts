import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cookies',
  templateUrl: './cookies.component.html',
  styleUrls: ['./cookies.component.css']
})
export class CookiesComponent implements OnInit {
  /** Consentement mesure d'audience (les cookies nécessaires sont toujours actifs). */
  analytics = false;
  saved = false;

  private readonly KEY = 'accent-cookie-consent';

  ngOnInit(): void {
    try {
      const v = localStorage.getItem(this.KEY);
      if (v === 'all') this.analytics = true;
      else this.analytics = false;
    } catch { /* localStorage indisponible */ }
  }

  acceptAll(): void { this.analytics = true; this.persist('all'); }
  refuseAll(): void { this.analytics = false; this.persist('necessary'); }
  save(): void { this.persist(this.analytics ? 'all' : 'necessary'); }

  private persist(value: 'all' | 'necessary'): void {
    try { localStorage.setItem(this.KEY, value); } catch { /* ignore */ }
    this.saved = true;
  }
}
