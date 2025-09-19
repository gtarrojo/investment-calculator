import { Injectable } from "@angular/core";
import {
  InvestmentDataInput,
  InvestmentResults,
} from "./investment-data.model";

@Injectable({
  providedIn: "root",
})
export class CalculatorService {
  results!: InvestmentResults[];
  constructor() {}

  getResult() {
    return this.results;
  }

  postResult(data: InvestmentDataInput) {
    const annualData = [];
    let investmentValue = data.initial;

    for (let i = 0; i < data.duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (data.return / 100);
      investmentValue += interestEarnedInYear + data.annual;
      const totalInterest = investmentValue - data.annual * year - data.initial;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: data.annual,
        totalInterest: totalInterest,
        totalAmountInvested: data.initial + data.annual * year,
      });
    }
    this.results = annualData;
    console.log(this.results);
  }
}
