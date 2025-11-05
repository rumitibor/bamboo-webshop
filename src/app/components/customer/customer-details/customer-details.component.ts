import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { Customer } from '../../../models/customer.model';
import { CustomerService } from '../../../services/customer.service';

@Component({
  selector: 'app-customer-details',
  templateUrl: './customer-details.component.html',
  styleUrls: ['./customer-details.component.css'],
})
export class CustomerDetailsComponent implements OnInit {
  public customer?: Customer;

  constructor(
    private custormerService: CustomerService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (params: ParamMap) => {
        let customerId = params.get('id');

        if (customerId) {
          this.custormerService.getCustomerWithGetDoc(customerId).subscribe({
            next: (data) => (this.customer = data),
          });
        }
      },
    });
  }

  onDeleteCustomer(id?: string): void {
    if (id && confirm(`Do you wanna delete customer with id: ${id}?`)) {
      this.custormerService.deleteCustomer(id).subscribe({
        complete: () => {
          this.router.navigate(['customers']);
        },
      });
    }
  }

  onUpdateCustomer(id?: string) {
    if (id) {
      this.router.navigate(['customers', id, 'edit']);
    }
  }
}
