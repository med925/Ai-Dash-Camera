import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Rend un titre "bicolore" : le dernier mot passe en jaune (classe text-cyber-cyan,
 * dont la teinte s'adapte à la surface — jaune foncé sur clair, jaune vif sur sombre).
 * Usage : [innerHTML]="('MA.CLE' | translate) | bicolorize"
 */
@Pipe({ name: 'bicolorize' })
export class BicolorizePipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string | null | undefined): SafeHtml {
    const esc = (x: string) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const text = (value ?? '').toString().trim();
    if (!text) { return this.sanitizer.bypassSecurityTrustHtml(''); }
    const parts = text.split(/\s+/);
    const accentOpen = '<span class="ttl-accent text-cyber-cyan">';
    const accentClose = '</span>';
    if (parts.length < 2) {
      return this.sanitizer.bypassSecurityTrustHtml(accentOpen + esc(text) + accentClose);
    }
    const last = parts.pop() as string;
    const head = parts.join(' ');
    return this.sanitizer.bypassSecurityTrustHtml(esc(head) + ' ' + accentOpen + esc(last) + accentClose);
  }
}
