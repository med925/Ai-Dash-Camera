import { Directive, ElementRef, OnInit, OnDestroy, Renderer2 } from '@angular/core';
import { Subscription } from 'rxjs';
import { ThemeService } from '../services/theme.service';

/**
 * Applique à une section [data-surface] une apparence forcée (surface-light /
 * surface-dark) selon son rôle et le thème courant — pour l'alternance
 * bleu ↔ blanc indépendante du thème global.
 *   - panel   : suit le thème (clair en thème clair, sombre en thème sombre)
 *   - content : inversé (sombre en thème clair, clair en thème sombre)
 *   - lime    : inchangé (bande lime)
 */
@Directive({
  selector: '[data-surface]'
})
export class SurfaceDirective implements OnInit, OnDestroy {
  private sub?: Subscription;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private theme: ThemeService
  ) {}

  ngOnInit(): void {
    this.sub = this.theme.theme$.subscribe(() => this.apply());
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  private apply(): void {
    const surf = this.el.nativeElement.getAttribute('data-surface') || 'panel';
    this.renderer.removeClass(this.el.nativeElement, 'surface-light');
    this.renderer.removeClass(this.el.nativeElement, 'surface-dark');
    if (surf === 'lime') { return; }
    const themeLight = !this.theme.isDark;
    const light = surf === 'content' ? !themeLight : themeLight;
    this.renderer.addClass(this.el.nativeElement, light ? 'surface-light' : 'surface-dark');
  }
}
