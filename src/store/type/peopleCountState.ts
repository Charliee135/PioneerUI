export interface PeopleState {
  childrenCount: number;
  adultCount: number;
  elderlyCount: number;
  energyCount: number;
  totalCount: number;
  activityPacked: number;
}

export interface PeopleRootState {
  people: PeopleState;
}
