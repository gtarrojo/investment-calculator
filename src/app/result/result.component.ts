import { Component, inject } from "@angular/core";
import { InvestmentResults } from "../investment-data.model";
import { CalculatorService } from "../calculator.service";
import { CurrencyPipe } from "@angular/common";

@Component({
  selector: "app-result",
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: "./result.component.html",
  styleUrl: "./result.component.css",
})
export class ResultComponent {
  calculatorService = inject(CalculatorService);
  get results() {
    return this.calculatorService.getResult();
  }
}
