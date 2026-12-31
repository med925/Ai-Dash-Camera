import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-pilot-offer',
  templateUrl: './pilot-offer.component.html',
  styleUrls: ['./pilot-offer.component.css']
})
export class PilotOfferComponent implements OnInit {
  /** Accès réservé par code (communiqué par ACCENT). */
  unlocked = false;
  code = '';
  error = false;

  // Formulaire « demander un pilote »
  nom = ''; entreprise = ''; nbVehicules = ''; typeVehicules = ''; tel = ''; dep = '';
  messageReady = false;
  composed = '';
  mailtoHref = '';

  private readonly ACCESS_CODE = '1234';
  private readonly KEY = 'accent-gate-pilot';

  constructor(private translate: TranslateService) {}

  ngOnInit(): void {
    try { if (sessionStorage.getItem(this.KEY) === '1') this.unlocked = true; } catch { /* ignore */ }
  }

  submit(): void {
    if (this.code.trim() === this.ACCESS_CODE) {
      this.unlocked = true; this.error = false;
      try { sessionStorage.setItem(this.KEY, '1'); } catch { /* ignore */ }
    } else {
      this.error = true;
    }
  }

  prepare(): void {
    const t = this.translate;
    const lines = [
      `${t.instant('PILOT.FORM_NAME')}: ${this.nom}`,
      `${t.instant('PILOT.FORM_COMPANY')}: ${this.entreprise}`,
      `${t.instant('PILOT.FORM_COUNT')}: ${this.nbVehicules}`,
      `${t.instant('PILOT.FORM_TYPE')}: ${this.typeVehicules}`,
      `${t.instant('PILOT.FORM_PHONE')}: ${this.tel}`,
      `${t.instant('PILOT.FORM_DEPT')}: ${this.dep}`,
    ];
    this.composed = `${t.instant('PILOT.FORM_INTRO_MAIL')}\n\n${lines.join('\n')}`;
    this.mailtoHref = 'mailto:contact@accentfrance.com?subject=' +
      encodeURIComponent(t.instant('PILOT.FORM_SUBJECT')) +
      '&body=' + encodeURIComponent(this.composed);
    this.messageReady = true;
  }

  copy(): void {
    try { navigator.clipboard?.writeText(this.composed); } catch { /* ignore */ }
  }
}
