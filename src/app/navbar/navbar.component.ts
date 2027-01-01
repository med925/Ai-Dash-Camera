import { Component, AfterViewInit, OnDestroy, NgZone } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { ThemeService } from '../services/theme.service';
import { TranslateService } from '@ngx-translate/core';

const LANG_STORAGE_KEY = 'accent-lang';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css'],
  host: {
    '[class.hdr-dark]': "headerMode === 'dark'",
    '[class.hdr-light]': "headerMode === 'light'",
    '(window:scroll)': 'updateContrast()',
    '(window:resize)': 'updateContrast()'
  }
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  /** Appearance of the header itself — always the OPPOSITE of the section beneath it. */
  headerMode: 'dark' | 'light' = 'dark';

  private routerSub?: Subscription;

  constructor(
    public theme: ThemeService,
    public translate: TranslateService,
    private router: Router,
    private zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    // Initial pass (after the routed page has rendered its sections)
    this.deferUpdate();
    // Recompute whenever the page changes (each page has its own sections)
    this.routerSub = this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe(() => this.deferUpdate());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private deferUpdate(): void {
    // Let the DOM settle, then measure outside Angular to avoid extra change detection.
    this.zone.runOutsideAngular(() => {
      setTimeout(() => this.zone.run(() => this.updateContrast()), 60);
    });
  }

  /**
   * Finds the section currently under the header and sets the header to the opposite mode.
   * Surface model (matches the static mockups):
   *   - lime    → always light
   *   - content → light only in dark theme (it is the "flipped" surface)
   *   - panel   → light only in light theme (it is the base surface)
   * A light section → dark header; a dark section → light header.
   */
  updateContrast(): void {
    if (typeof document === 'undefined') { return; }
    const probeY = 84; // just below the fixed header
    const surfaces = Array.from(document.querySelectorAll<HTMLElement>('[data-surface]'));
    let surf = 'panel';
    if (surfaces.length) {
      let cur: HTMLElement | null = null;
      for (const el of surfaces) {
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) { cur = el; break; }
      }
      if (!cur) { cur = surfaces[0]; }
      surf = cur.getAttribute('data-surface') || 'panel';
    }
    const themeLight = !this.theme.isDark;
    const sectionLight = surf === 'lime' ? true : surf === 'content' ? !themeLight : themeLight;
    this.headerMode = sectionLight ? 'dark' : 'light';
  }

  toggleTheme(): void {
    this.theme.toggle();
    this.deferUpdate();
  }

  isMobileMenuOpen = false;
  isMobileSolutionsOpen = false;
  isMobileClientOpen = false;

  get currentLang(): string {
    return (this.translate.currentLang || this.translate.defaultLang || 'fr').toUpperCase().slice(0, 2);
  }

  switchLanguage() {
    const next = this.translate.currentLang === 'fr' ? 'en' : 'fr';
    this.translate.use(next);
    localStorage.setItem(LANG_STORAGE_KEY, next);
    document.documentElement.lang = next;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    if (!this.isMobileMenuOpen) {
      this.isMobileSolutionsOpen = false;
      this.isMobileClientOpen = false;
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
    this.isMobileSolutionsOpen = false;
    this.isMobileClientOpen = false;
  }

  toggleMobileSolutions() {
    this.isMobileSolutionsOpen = !this.isMobileSolutionsOpen;
  }

  toggleMobileClient() {
    this.isMobileClientOpen = !this.isMobileClientOpen;
  }
}
