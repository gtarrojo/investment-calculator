export interface InvestmentDataInput {
  initial: number;
  annual: number;
  return: number;
  duration: number;
}

export interface InvestmentResults {
  year: number;
  interest: number;
  valueEndOfYear: number;
  annualInvestment: number;
  totalInterest: number;
  totalAmountInvested: number;
}
