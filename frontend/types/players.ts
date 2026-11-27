export interface PlayersSummaryResponse {
  activePlayers: {
    value: number;
    previousValue: number;
  };
  registrations: {
    value: number;
    previousValue: number;
  };
  firstTimeDepositors: {
    value: number;
    previousValue: number;
  };
}

export interface PlayerTrendPoint {
  date: string;
  value: number;
}
