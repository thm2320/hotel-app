export interface DinnerCount {
  date: string;
  count: number;
}

export interface DinnerCountsResponse {
  today: DinnerCount;
  tomorrow: DinnerCount;
}
