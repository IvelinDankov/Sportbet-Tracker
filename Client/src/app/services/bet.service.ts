import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import { Bet } from "../models/bet.model.js";

@Injectable({ providedIn: "root" })
export class BetService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:3030/api";

  isLoading = signal(false);
  error = signal<string | null>(null);
  bankroll = signal(1000);

  // NORMAL writable signal - FULL CONTROL
  bets = signal<Bet[]>([]);

  constructor() {
    this.loadBets();
  }

  loadBets() {
    this.isLoading.set(true);
    this.error.set(null);

    this.http.get<Bet[]>(`${this.baseUrl}/bet/all`).subscribe({
      next: (bets) => {
        this.bets.set(bets);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.isLoading.set(false);
        console.error("Load failed", err);
      },
    });
  }

  addBet(betData: Omit<Bet, "id" | "pnl">) {
    this.isLoading.set(true);
    const bet = { ...betData, pnl: -betData.stake, outcome: "pending" };

    this.http.post<Bet>(`${this.baseUrl}/bet/new`, bet).subscribe({
      next: (newBet) => {
        // OPTIMISTIC UPDATE - BET APPEARS INSTANTLY
        this.bets.update((currentBets) => [...currentBets, newBet]);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error("Add failed:", err);
        this.isLoading.set(false);
        this.error.set("Failed to add bet");
      },
    });
  }

  updateOutcome(id: number, outcome: "win" | "loss" | "pending") {
    const bet = this.bets().find((b) => b.id === id);

    if (!bet) return;

    let pnl;

    if (outcome === "win") {
      pnl = bet.stake * (bet.odds - 1);
    } else if (outcome === "loss") {
      pnl = -bet.stake;
    } else {
      pnl = -bet.stake;
    }

    this.http.patch(`${this.baseUrl}/bet/${id}`, { outcome, pnl }).subscribe({
      next: (updatedBet) => {
        console.log("Backend returned: ", updatedBet);

        this.bets.update((allBets) =>
          allBets.map((b) => (b.id === id ? { ...b, outcome, pnl } : b))
        );
      },
    });
  }

  refresh() {
    this.loadBets();
  }

  deleteBet(id: number) {
    this.bets.update((bets) => bets.filter((bet) => bet.id !== id));

    this.http.delete(`${this.baseUrl}/bet/${id}/delete`).subscribe({
      next: () => {
        this.loadBets();
        this.isLoading.set(false);
        console.log("Successfully deleted!");
      },
      error: (err) => {
        this.isLoading.set(false);
        this.error.set(err.message);
        console.log(err.message);
      },
    });
  }
}
