import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { TranslateModule } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { ContactComponent } from './contact/contact.component';
import { ServicesComponent } from './services/services.component';
import { SolutionsComponent } from './solutions/solutions.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { OfferComponent } from './offer/offer.component';
import { IntegratorComponent } from './integrator/integrator.component';
import { ScrollRevealDirective } from './directives/scroll-reveal.directive';
import { SurfaceDirective } from './directives/surface.directive';
import { BicolorizePipe } from './pipes/bicolorize.pipe';
import { ProductsComponent } from './products/products.component';
import { LogisticsComponent } from './logistics/logistics.component';
import { OilGasComponent } from './oil-gas/oil-gas.component';
import { TaxiComponent } from './taxi/taxi.component';
import { SchoolBusComponent } from './school-bus/school-bus.component';
import { PublicBusComponent } from './public-bus/public-bus.component';
import { CarRentalComponent } from './car-rental/car-rental.component';
import { ComplianceComponent } from './compliance/compliance.component';
import { CompanyComponent } from './company/company.component';
import { InsurerComponent } from './insurer/insurer.component';
import { SectorComponent } from './sector/sector.component';
import { LegalNoticeComponent } from './legal-notice/legal-notice.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { CookiesComponent } from './cookies/cookies.component';
import { PilotOfferComponent } from './pilot-offer/pilot-offer.component';
import { InvestorsComponent } from './investors/investors.component';
import { ProductMf2Component } from './product-mf2/product-mf2.component';
import { ProductTechnologyComponent } from './product-technology/product-technology.component';
import { ProductComplianceComponent } from './product-compliance/product-compliance.component';
import { ProductFeaturesComponent } from './product-features/product-features.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NavbarComponent,
    FooterComponent,
    ContactComponent,
    ServicesComponent,
    SolutionsComponent,
    AboutUsComponent,
    OfferComponent,
    IntegratorComponent,
    ScrollRevealDirective,
    SurfaceDirective,
    BicolorizePipe,
    ProductsComponent,
    LogisticsComponent,
    OilGasComponent,
    TaxiComponent,
    SchoolBusComponent,
    PublicBusComponent,
    CarRentalComponent,
    ComplianceComponent,
    CompanyComponent,
    InsurerComponent,
    SectorComponent,
    LegalNoticeComponent,
    PrivacyPolicyComponent,
    CookiesComponent,
    PilotOfferComponent,
    InvestorsComponent,
    ProductMf2Component,
    ProductTechnologyComponent,
    ProductComplianceComponent,
    ProductFeaturesComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    TranslateModule.forRoot({
      defaultLanguage: 'fr'
    })
  ],
  providers: [
    ...provideTranslateHttpLoader({ prefix: './assets/i18n/', suffix: '.json' })
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
