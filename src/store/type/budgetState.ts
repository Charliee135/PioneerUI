export interface BudgetState {
  budget: string;
  currency: string;
}

export interface BudgetRootState {
  budget: BudgetState;
}
