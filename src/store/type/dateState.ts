export interface DateState {
  selectedRange: {
    startDate: Date;
    endDate: Date;
  } | null;
}

export interface DateRangeRootState {
  date: DateState;
}
