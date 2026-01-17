export interface Bet {
  id: number;
  date: string;
  match: string;
  stake: number;
  odds: number;
  outcome: "win" | "loss" | "pending" | "void";
  pnl: number;
}
