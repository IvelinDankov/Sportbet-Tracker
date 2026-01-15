import { computed, effect, Injectable, signal } from "@angular/core";
import { Bet } from "../models/bet.model.js";

@Injectable({
  providedIn: "root",
})
export class BetService {
  bets = signal<Bet[]>([]);

  bankroll = signal(1000);
  totalPnl = computed(() => this.bets().reduce((sum, bet) => sum + bet.pnl, 0));

  winRate = computed(() => {
    const wins = this.bets().filter((bet) => bet.outcome === "win").length;
    return this.bets().length ? (wins / this.bets().length) * 100 : 0;
  });

  riskLevel = computed(() => {
    const avgStake = this.bets().length
      ? this.bets().reduce((sum, b) => sum + b.stake, 0) / this.bets().length
      : 0;

    return (avgStake / this.bankroll()) * 100 > 2 ? "HIGH" : "OK";
  });

  constructor() {
    this.loadFromStorage();
    effect(() => {
      this.bankroll.set(1000 + this.totalPnl());
      this.saveToStorage();
    });
  }

  addBet(betData: Omit<Bet, "id" | "pnl">) {
    // Always start as pending bet
    const betDataWithOutcome = { ...betData, outcome: "pending" };
    const pnl = -betData.stake; // Pending = unrealized loss

    // ✅ IMMUTABLE UPDATE - creates NEW array
    this.bets.update((bets) => [
      ...bets,
      {
        ...betData,
        id: Date.now(),
        pnl,
      },
    ]);

    // ❌ REMOVE THIS LINE - effect handles bankroll automatically
    // this.bankroll.update(() => this.bankroll() - betData.stake);
  }

  deleteBet(id: number) {
    this.bets.update((bets) => bets.filter((b) => b.id !== id));
  }

  loadFromStorage() {
    const savedBets = localStorage.getItem("bankrollBets");
    if (savedBets) {
      this.bets.set(JSON.parse(savedBets));
    }
  }

  saveToStorage() {
    localStorage.setItem("bankrollBets", JSON.stringify(this.bets()));
  }
}
