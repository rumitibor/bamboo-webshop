import { Component, OnDestroy, OnInit } from '@angular/core';
import { Customer } from '../../../models/customer.model';
import { CustomerService } from '../../../services/customer.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

interface Car {
  type: string;
  year: number;
  isUsed: boolean;
}

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.component.html',
  styleUrls: ['./customer-list.component.css'],
})
export class CustomerListComponent implements OnInit {
  customers$!: Observable<Customer[]>;

  customObservable$ = new Observable<string>((subscriber) => {
    let count = 0;
    const intervalId = setInterval(() => {
      subscriber.next(`Count: ${count++}`);
      if (count > 5) {
        subscriber.complete();
        clearInterval(intervalId);
      }
    }, 1000);
  });

  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.customers$ = this.customerService.getCustomersWithGetDocs();
  }

  onSelect(id?: string) {
    if (id) {
      this.router.navigate(['customers', id]);
    }
  }
}
