import { HttpClient } from "@angular/common/http";
import { computed, inject, Injectable, signal } from "@angular/core";
import { Bet } from "../models/bet.model.js";

@Injectable({ providedIn: "root" })
export class BetService {
  private http = inject(HttpClient);
  private baseUrl = "http://localhost:3030/api";
  bets = signal<Bet[]>([]);

  readonly pageSize = 15;
  readonly currentPage = signal(1);

  // bet.service.ts - НОВ computed (замени стария)

  readonly paginatedBets = computed(() => {
    const page = this.currentPage();
    const size = this.pageSize;
    const start = (page - 1) * size;
    const end = page * size;

    // DEBUG - виж в Console какво филтрира
    const result = this.bets().slice(start, end);
    console.log(
      `📄 Page ${page}: bets ${start}-${end - 1}, showing ${result.length}/${this.bets().length}`,
    );

    return result;
  });

  readonly totalPages = computed(() => {
    return Math.ceil(this.bets().length / this.pageSize);
  });

  isLoading = signal(false);
  error = signal<string | null>(null);
  bankroll = signal(1000);

  // NORMAL writable signal - FULL CONTROL

  constructor() {
    this.loadBets();
    this.loadBankroll();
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
          allBets.map((b) => (b.id === id ? { ...b, outcome, pnl } : b)),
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

  // bet.service.ts - ДОБАВИ този метод
  setBankroll(amount: number) {
    if (amount >= 100 && amount <= 100000) {
      this.bankroll.set(amount);
      localStorage.setItem("bankroll", amount.toString()); // Запазва
    }
  }

  loadBankroll() {
    const saved = localStorage.getItem("bankroll");
    if (saved) {
      this.bankroll.set(parseFloat(saved));
    }
  }

  // bet.service.ts
  goToPage(page: number) {
    console.log(`🔄 Going to page ${page}`); // DEBUG
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page); // Трябва .set()!
    }
  }
}
