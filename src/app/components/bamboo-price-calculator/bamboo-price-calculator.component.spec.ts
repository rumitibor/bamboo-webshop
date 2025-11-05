import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BambooPriceCalculatorComponent } from './bamboo-price-calculator.component';

describe('BambooPriceCalculatorComponent', () => {
  let component: BambooPriceCalculatorComponent;
  let fixture: ComponentFixture<BambooPriceCalculatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BambooPriceCalculatorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BambooPriceCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
