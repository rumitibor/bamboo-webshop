import { CustomerService } from './../../../services/customer.service';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Customer } from '../../../models/customer.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-customer-filter',
  templateUrl: './customer-filter.component.html',
  styleUrls: ['./customer-filter.component.css'],
})
export class CustomerFilterComponent implements OnInit {
  customers: Customer[] = [];
  filterProperties: string[] = ['city', 'state', 'country', 'address'];
  selectedFilterProps?: { type: string; placeholder: string };
  selectedPropValues$?: Observable<string[]>;
  @ViewChild('filterValue') private filterValue!: ElementRef;
  constructor(private customerService: CustomerService) {}
  ngOnInit(): void {
    this.customerService.getCustomersWithGetDocs().subscribe({
      next: (data) => (this.customers = data),
    });
  }

  selectFilterBy(event: any) {
    this.selectedFilterProps = {
      type: `${event.value}`,
      placeholder: `Select ${event.value}`,
    };
    this.selectedPropValues$ = this.customerService.getPropertyValues(
      event.value
    );
    // this.customerService.getPropertyValues(event.value).subscribe();
  }

  filterCustomers(): void {
    if (this.selectedFilterProps) {
      // city
      const filterProp = this.selectedFilterProps.type;
      // Budapest
      const filterValue = this.filterValue.nativeElement.value;
      this.customerService
        .getFilteredCustomers(filterProp, filterValue)
        .subscribe({
          next: (customers: Customer[]) => {
            this.customers = customers;
          },
        });
    }
  }
}
