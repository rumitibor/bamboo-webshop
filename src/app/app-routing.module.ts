import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './components/main/main/main.component';
import { CustomerRegComponent } from './components/customer/customer-reg/customer-reg.component';
import { CustomerFilterComponent } from './components/customer/customer-filter/customer-filter.component';
import { CustomerDetailsComponent } from './components/customer/customer-details/customer-details.component';
import { CustomerComponent } from './components/customer/customer.component';
import { authGuard } from './guards/auth.guard';
import { authChildGuard } from './guards/auth-child.guard';
import { SignInComponent } from './components/sign-in/sign-in/sign-in.component';

const routes: Routes = [
  { path: '', component: MainComponent },
  { path: 'registration', component: CustomerRegComponent },
  { path: 'sign-in', component: SignInComponent },
  {
    path: 'filter',
    component: CustomerFilterComponent,
    canActivate: [authGuard],
  },
  {
    path: 'customers',
    component: CustomerComponent,
    canActivateChild: [authChildGuard],
    children: [
      { path: ':id', component: CustomerDetailsComponent },
      { path: ':id/edit', component: CustomerRegComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
