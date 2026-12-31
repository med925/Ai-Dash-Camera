import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-investors',
  templateUrl: './investors.component.html',
  styleUrls: ['./investors.component.css']
})
export class InvestorsComponent implements OnInit {
  unlocked = false;
  code = '';
  error = false;

  private readonly ACCESS_CODE = '0987';
  private readonly KEY = 'accent-gate-investors';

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
}
