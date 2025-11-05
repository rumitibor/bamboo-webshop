import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import {
  getAnalytics,
  provideAnalytics,
  ScreenTrackingService,
  UserTrackingService,
} from '@angular/fire/analytics';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getFunctions, provideFunctions } from '@angular/fire/functions';
import { getMessaging, provideMessaging } from '@angular/fire/messaging';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { CustomerRegComponent } from './components/customer/customer-reg/customer-reg.component';
import { CustomerListComponent } from './components/customer/customer-list/customer-list.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './components/navbar/navbar/navbar.component';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MainComponent } from './components/main/main/main.component';
import { CustomerFilterComponent } from './components/customer/customer-filter/customer-filter.component';
import { CustomerDetailsComponent } from './components/customer/customer-details/customer-details.component';
import { CustomerComponent } from './components/customer/customer.component';
import { SignInComponent } from './components/sign-in/sign-in/sign-in.component';
import { BambooPriceCalculatorComponent } from './components/bamboo-price-calculator/bamboo-price-calculator.component';

@NgModule({
  declarations: [
    AppComponent,
    CustomerRegComponent,
    CustomerListComponent,
    NavbarComponent,
    MainComponent,
    CustomerFilterComponent,
    CustomerDetailsComponent,
    CustomerComponent,
    SignInComponent,
    BambooPriceCalculatorComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    ToastrModule.forRoot(),
    BrowserAnimationsModule,
  ],

  providers: [
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'bamboo-webshop',
        appId: '1:150976527275:web:8f0fa46f6f25c62c2070ee',
        storageBucket: 'bamboo-webshop.firebasestorage.app',
        apiKey: 'AIzaSyCJ8LG9vmB41OiAyz-MXNkEhGBgO64WCZo',
        authDomain: 'bamboo-webshop.firebaseapp.com',
        messagingSenderId: '150976527275',
        measurementId: 'G-7M6TQT58MH',
      })
    ),
    provideAuth(() => getAuth()),
    provideAnalytics(() => getAnalytics()),
    ScreenTrackingService,
    UserTrackingService,
    provideFirestore(() => getFirestore()),
    provideFunctions(() => getFunctions()),
    provideMessaging(() => getMessaging()),
    provideStorage(() => getStorage()),
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
