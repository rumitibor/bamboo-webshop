import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CustomerService } from '../../../services/customer.service';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Customer } from '../../../models/customer.model';

@Component({
  selector: 'app-customer-reg',
  templateUrl: './customer-reg.component.html',
  styleUrls: ['./customer-reg.component.css'],
})
export class CustomerRegComponent implements OnInit {
  updateCustomerId?: string;

  customerRegForm: FormGroup = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[A-ZÁÉÍÓÖŐÚÜŰa-záéíóöőúüű\s'-]+$/), // csak betűk, szóköz, kötőjel
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[A-ZÁÉÍÓÖŐÚÜŰa-záéíóöőúüű\s'-]+$/),
    ]),
    address: new FormControl('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(100),
    ]),
    city: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[A-ZÁÉÍÓÖŐÚÜŰa-záéíóöőúüű\s'-]+$/),
    ]),
    state: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[A-ZÁÉÍÓÖŐÚÜŰa-záéíóöőúüű\s'-]+$/),
    ]),
    country: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(50),
      Validators.pattern(/^[A-ZÁÉÍÓÖŐÚÜŰa-záéíóöőúüű\s'-]+$/),
    ]),
    countryCode: new FormControl('+36', [Validators.required]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9\s\-()]{6,15}$/),
    ]),
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.maxLength(100),
    ]),
  });

  get firstName() {
    return this.customerRegForm.get('firstName');
  }

  get lastName() {
    return this.customerRegForm.get('lastName');
  }

  get address() {
    return this.customerRegForm.get('address');
  }

  get city() {
    return this.customerRegForm.get('city');
  }

  get state() {
    return this.customerRegForm.get('state');
  }

  get country() {
    return this.customerRegForm.get('country');
  }

  get phone() {
    return this.customerRegForm.get('phone');
  }

  get email() {
    return this.customerRegForm.get('email');
  }

  constructor(
    private customerService: CustomerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.customerRegForm.get('countryCode')?.valueChanges.subscribe((code) => {
      this.setPhoneValidator(code);
    });

    // ha van customerId
    this.activatedRoute.paramMap.subscribe({
      next: (params: ParamMap) => {
        let customerId = params.get('id');
        if (customerId) {
          this.customerService.getCustomerWithGetDoc(customerId).subscribe({
            next: (data) => {
              this.customerRegForm.patchValue(data);
              this.updateCustomerId = data.id;
            },
          });
        }
      },
    });
  }

  submitRegForm() {
    if (!this.customerRegForm.invalid) {
      const newCustomer: Customer = this.customerRegForm.value;

      if (this.updateCustomerId) {
        newCustomer.id = this.updateCustomerId;
        this.customerService.updateCustomer(newCustomer).subscribe({
          complete: () => {
            this.router.navigate(['']);
          },
        });
      } else {
        this.customerService.addCustomer(newCustomer).subscribe({
          next: (docRef) => {
            console.log('Customer saved with ID:', docRef['id']);
            this.customerRegForm.reset();
            this.router.navigate(['']);
          },
          error: (err) => {
            console.log(err);
          },
        });
      }
    }
  }

  setPhoneValidator(code: string) {
    let pattern: RegExp;
    switch (code) {
      case '+36': // Hungary
        pattern = /^[0-9]{9}$/;
        break;
      case '+49': // Germany
        pattern = /^[0-9]{10,11}$/;
        break;
      case '+1': // US/Canada
        pattern = /^[0-9]{10}$/;
        break;
      case '+44': // UK
        pattern = /^[0-9]{10}$/;
        break;
      case '+420': // Czech Republic
        pattern = /^[0-9]{9}$/;
        break;
      default:
        pattern = /^[0-9]{6,15}$/;
    }

    const phoneControl = this.customerRegForm.get('phone');
    phoneControl?.setValidators([
      Validators.required,
      Validators.pattern(pattern),
    ]);
    phoneControl?.updateValueAndValidity();
  }

  onCountryCodeChange() {
    const code = this.customerRegForm.get('countryCode')?.value;
    this.setPhoneValidator(code);
  }
}
