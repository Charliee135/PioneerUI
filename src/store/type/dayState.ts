export interface SelectedItemsState {
  selectedItems: {[cardId: string]: string[]};
}

export interface DayRootState {
  selectedItems: SelectedItemsState;
}
