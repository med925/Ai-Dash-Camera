import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ContactComponent } from './contact/contact.component';
import { ServicesComponent } from './services/services.component';
import { SolutionsComponent } from './solutions/solutions.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { OfferComponent } from './offer/offer.component';
import { IntegratorComponent } from './integrator/integrator.component';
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

const routes: Routes = [
  { path: '', component: HomeComponent, data: { titleKey: 'PAGE_TITLES.HOME', descriptionKey: 'PAGE_DESCRIPTIONS.HOME' } },
  { path: 'contact', component: ContactComponent, data: { titleKey: 'PAGE_TITLES.CONTACT', descriptionKey: 'PAGE_DESCRIPTIONS.CONTACT' } },
  { path: 'services', component: ServicesComponent, data: { titleKey: 'PAGE_TITLES.SERVICES', descriptionKey: 'PAGE_DESCRIPTIONS.SERVICES' } },
  { path: 'solutions', component: SolutionsComponent, data: { titleKey: 'PAGE_TITLES.SOLUTIONS', descriptionKey: 'PAGE_DESCRIPTIONS.SOLUTIONS' } },
  { path: 'about-us', component: AboutUsComponent, data: { titleKey: 'PAGE_TITLES.ABOUT_US', descriptionKey: 'PAGE_DESCRIPTIONS.ABOUT_US' } },
  { path: 'offer', component: OfferComponent, data: { titleKey: 'PAGE_TITLES.OFFER', descriptionKey: 'PAGE_DESCRIPTIONS.OFFER' } },
  { path: 'integrator', component: IntegratorComponent, data: { titleKey: 'PAGE_TITLES.INTEGRATOR', descriptionKey: 'PAGE_DESCRIPTIONS.INTEGRATOR' } },
  { path: 'products', component: ProductsComponent, data: { titleKey: 'PAGE_TITLES.PRODUCTS', descriptionKey: 'PAGE_DESCRIPTIONS.PRODUCTS' } },
  { path: 'logistics', component: LogisticsComponent, data: { titleKey: 'PAGE_TITLES.LOGISTICS', descriptionKey: 'PAGE_DESCRIPTIONS.LOGISTICS' } },
  { path: 'oil-gas', component: OilGasComponent, data: { titleKey: 'PAGE_TITLES.OIL_GAS', descriptionKey: 'PAGE_DESCRIPTIONS.OIL_GAS' } },
  { path: 'taxi', component: TaxiComponent, data: { titleKey: 'PAGE_TITLES.TAXI', descriptionKey: 'PAGE_DESCRIPTIONS.TAXI' } },
  { path: 'school-bus', component: SchoolBusComponent, data: { titleKey: 'PAGE_TITLES.SCHOOL_BUS', descriptionKey: 'PAGE_DESCRIPTIONS.SCHOOL_BUS' } },
  { path: 'public-bus', component: PublicBusComponent, data: { titleKey: 'PAGE_TITLES.PUBLIC_BUS', descriptionKey: 'PAGE_DESCRIPTIONS.PUBLIC_BUS' } },
  { path: 'car-rental', component: CarRentalComponent, data: { titleKey: 'PAGE_TITLES.CAR_RENTAL', descriptionKey: 'PAGE_DESCRIPTIONS.CAR_RENTAL' } },
  { path: 'compliance', component: ComplianceComponent, data: { titleKey: 'PAGE_TITLES.COMPLIANCE', descriptionKey: 'PAGE_DESCRIPTIONS.COMPLIANCE' } },
  { path: 'company', component: CompanyComponent, data: { titleKey: 'PAGE_TITLES.COMPANY', descriptionKey: 'PAGE_DESCRIPTIONS.COMPANY' } },
  { path: 'insurer', component: InsurerComponent, data: { titleKey: 'PAGE_TITLES.INSURER', descriptionKey: 'PAGE_DESCRIPTIONS.INSURER' } },

  { path: 'flottes', component: SectorComponent, data: { sectorKey: 'FLOTTES', image: 'assets/fleet-truck-longhaul.jpg', titleKey: 'PAGE_TITLES.FLOTTES', descriptionKey: 'PAGE_DESCRIPTIONS.FLOTTES' } },
  { path: 'auto-ecoles', component: SectorComponent, data: { sectorKey: 'AUTO_ECOLES', image: 'assets/auto-ecole-street.jpg', titleKey: 'PAGE_TITLES.AUTO_ECOLES', descriptionKey: 'PAGE_DESCRIPTIONS.AUTO_ECOLES' } },
  { path: 'lld-loa', component: SectorComponent, data: { sectorKey: 'LLD_LOA', image: 'assets/lld-keys-closeup.jpg', titleKey: 'PAGE_TITLES.LLD_LOA', descriptionKey: 'PAGE_DESCRIPTIONS.LLD_LOA' } },
  { path: 'taxis', component: SectorComponent, data: { sectorKey: 'TAXIS', image: 'assets/taxi1.jpg', titleKey: 'PAGE_TITLES.TAXIS', descriptionKey: 'PAGE_DESCRIPTIONS.TAXIS' } },
  { path: 'transport', component: SectorComponent, data: { sectorKey: 'TRANSPORT', image: 'assets/bus-vehicule.jpg', titleKey: 'PAGE_TITLES.TRANSPORT', descriptionKey: 'PAGE_DESCRIPTIONS.TRANSPORT' } },
  { path: 'adr', component: SectorComponent, data: { sectorKey: 'ADR', image: 'assets/oil-truck.jpg', titleKey: 'PAGE_TITLES.ADR', descriptionKey: 'PAGE_DESCRIPTIONS.ADR' } },
  { path: 'particuliers', component: SectorComponent, data: { sectorKey: 'PARTICULIERS', image: 'assets/hero-driver.jpg', titleKey: 'PAGE_TITLES.PARTICULIERS', descriptionKey: 'PAGE_DESCRIPTIONS.PARTICULIERS' } },

  { path: 'mentions-legales', component: LegalNoticeComponent, data: { titleKey: 'PAGE_TITLES.LEGAL_NOTICE', descriptionKey: 'PAGE_DESCRIPTIONS.LEGAL_NOTICE' } },
  { path: 'politique-confidentialite', component: PrivacyPolicyComponent, data: { titleKey: 'PAGE_TITLES.PRIVACY_POLICY', descriptionKey: 'PAGE_DESCRIPTIONS.PRIVACY_POLICY' } },
  { path: 'cookies', component: CookiesComponent, data: { titleKey: 'PAGE_TITLES.COOKIES', descriptionKey: 'PAGE_DESCRIPTIONS.COOKIES' } },
  { path: 'offre-pilote', component: PilotOfferComponent, data: { titleKey: 'PAGE_TITLES.PILOT_OFFER', descriptionKey: 'PAGE_DESCRIPTIONS.PILOT_OFFER' } },
  { path: 'investisseurs', component: InvestorsComponent, data: { titleKey: 'PAGE_TITLES.INVESTORS', descriptionKey: 'PAGE_DESCRIPTIONS.INVESTORS' } },
  { path: 'mf2', component: ProductMf2Component, data: { titleKey: 'PAGE_TITLES.MF2', descriptionKey: 'PAGE_DESCRIPTIONS.MF2' } },
  { path: 'technologie', component: ProductTechnologyComponent, data: { titleKey: 'PAGE_TITLES.TECHNOLOGY', descriptionKey: 'PAGE_DESCRIPTIONS.TECHNOLOGY' } },
  { path: 'conformite', component: ProductComplianceComponent, data: { titleKey: 'PAGE_TITLES.CONFORMITE', descriptionKey: 'PAGE_DESCRIPTIONS.CONFORMITE' } },
  { path: 'fonctionnalites', component: ProductFeaturesComponent, data: { titleKey: 'PAGE_TITLES.FEATURES', descriptionKey: 'PAGE_DESCRIPTIONS.FEATURES' } },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled', 
      anchorScrolling: 'enabled', 
      scrollOffset: [0, 80] 
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
