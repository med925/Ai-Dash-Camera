import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-sector',
  templateUrl: './sector.component.html',
  styleUrls: ['./sector.component.css']
})
export class SectorComponent implements OnInit, OnDestroy {
  key = '';
  image = '';
  private sub?: Subscription;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.sub = this.route.data.subscribe(d => {
      this.key = d['sectorKey'] || '';
      this.image = d['image'] || '';
      window.scrollTo(0, 0);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  k(suffix: string): string {
    return 'SECTORS.' + this.key + '.' + suffix;
  }
}
