import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-invenstment-result',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './invenstment-result.component.html',
  styleUrl: './invenstment-result.component.css',
})
export class InvenstmentResultComponent {
  @Input() results?: {
    year: number;
    interest: number;
    valueEndOfYear: number;
    annualInvestment: number;
    totalInterest: number;
    totalAmountInvested: number;
  }[];
}
