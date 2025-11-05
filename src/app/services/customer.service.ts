import { Injectable } from '@angular/core';
import {
  addDoc,
  collection,
  collectionData,
  deleteDoc,
  doc,
  DocumentData,
  Firestore,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from '@angular/fire/firestore';

import {
  BehaviorSubject,
  distinct,
  from,
  map,
  mergeMap,
  Observable,
  timer,
  toArray,
} from 'rxjs';
import { Customer } from '../models/customer.model';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private customersCollectionRef;

  constructor(private firestore: Firestore) {
    this.customersCollectionRef = collection(this.firestore, 'customers');
  }

  //*CREATE

  addCustomer(customer: Customer): Observable<DocumentData> {
    return from(addDoc(this.customersCollectionRef, customer));
  }

  // nem teremt folyamatos kapcsolatot, egyszeri olvasás
  getCustomersWithGetDocs(): Observable<Customer[]> {
    return from(getDocs(this.customersCollectionRef)).pipe(
      map((snapshot) => {
        const resultList = snapshot.docs.map((doc) => {
          const customerData: Customer = doc.data() as Customer;
          customerData.id = doc.id;
          return customerData;
        });
        return resultList;
      })
    );
  }

  //*READ ONE

  // nem teremt folyamatos kapcsolatot - egyszeri olvasás
  getCustomerWithGetDoc(id: string) {
    const customerDoc = doc(this.firestore, `customers/${id}`);
    return from(getDoc(customerDoc)).pipe(
      map((doc) => {
        const customerData: Customer = doc.data() as Customer;
        customerData.id = doc.id;
        return customerData;
      })
    );
  }

  //* DELETE
  deleteCustomer(customerId: string): Observable<void> {
    const customerDoc = doc(this.firestore, `customers/${customerId}`);
    return from(deleteDoc(customerDoc));
  }

  //* UPDATE
  updateCustomer(customer: Customer): Observable<void> {
    const customerDoc = doc(this.firestore, `customers/${customer.id}`);
    return from(setDoc(customerDoc, customer));
  }

  //* Get values for filter property with rxjs
  getPropertyValues(prop: string) {
    return from(getDocs(this.customersCollectionRef)).pipe(
      map((snapshot) => snapshot.docs.map((doc) => doc.data()[prop])),
      mergeMap((dataList) => dataList),
      distinct(),
      toArray()
    );
  }

  getFilteredCustomers(prop: string, value: string): Observable<Customer[]> {
    const q = query(this.customersCollectionRef, where(prop, '==', value));
    return collectionData(q, { idField: 'id' }) as Observable<Customer[]>;
  }
}
