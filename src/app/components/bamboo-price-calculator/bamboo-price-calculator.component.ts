import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface PottedBamboo {
  id: string;
  name: string;
  pricePerPiece: number;
}

type DiameterKey = '20-30' | '30-40' | '40-50';

@Component({
  selector: 'app-bamboo-price-calculator',
  templateUrl: './bamboo-price-calculator.component.html',
  styleUrls: ['./bamboo-price-calculator.component.scss'],
})
export class BambooPriceCalculatorComponent implements OnInit {
  form: FormGroup;

  // 4 fajta földlabdás bambusz (saját árakkal módosítható)
  pottedList: PottedBamboo[] = [
    { id: 'p1', name: 'Földlabda - Fajta A', pricePerPiece: 3500 },
    { id: 'p2', name: 'Földlabda - Fajta B', pricePerPiece: 4200 },
    { id: 'p3', name: 'Földlabda - Fajta C', pricePerPiece: 2900 },
    { id: 'p4', name: 'Földlabda - Fajta D', pricePerPiece: 5000 },
  ];

  // méterárak átmérő szerint
  meterPrices: Record<DiameterKey, number> = {
    '20-30': 300,
    '30-40': 400,
    '40-50': 600,
  };

  // számított értékek
  pottedSubtotal: number = 0;
  poleSubtotal: number = 0;
  totalPrice: number = 0;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      // választás: 'potted' = földlabdás, 'pole' = rúd
      type: ['potted', Validators.required],

      // földlabdás mezők
      pottedId: [this.pottedList[0].id],
      pottedQty: [1, [Validators.required, Validators.min(1)]],

      // rúd mezők
      diameter: ['20-30'],
      length: [1, [Validators.required, Validators.min(0.1)]], // lehet 1 tizedesjegy
      poleQty: [1, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    // automatikusan számol minden változáskor
    this.form.valueChanges.subscribe(() => this.recalculate());
    this.recalculate();
  }

  isPotted(): boolean {
    return this.form.get('type')!.value === 'potted';
  }

  isPole(): boolean {
    return this.form.get('type')!.value === 'pole';
  }

  recalculate(): void {
    const v = this.form.value;

    if (v.type === 'potted') {
      const chosen =
        this.pottedList.find((x) => x.id === v.pottedId) || this.pottedList[0];
      const qty = Math.max(0, parseInt(v.pottedQty as any, 10) || 0);
      this.pottedSubtotal = Math.round(chosen.pricePerPiece * qty);
      this.poleSubtotal = 0;
      this.totalPrice = this.pottedSubtotal;
    } else {
      const key = v.diameter as DiameterKey;
      const pricePerM = this.meterPrices[key] || 0;
      // kerekítjük a hosszt 1 tizedesre (felhasználói bemenetnél float pontossági hibák miatt)
      let length = parseFloat(v.length as any) || 0;
      length = Math.round(length * 10) / 10;
      const qty = Math.max(0, parseInt(v.poleQty as any, 10) || 0);
      this.poleSubtotal = Math.round(pricePerM * length * qty);
      this.pottedSubtotal = 0;
      this.totalPrice = this.poleSubtotal;
    }
  }
}
