import { Component, computed, inject } from "@angular/core";
import { BetService } from "../../services/bet.service.js";
import {
  CommonModule,
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
} from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Bet } from "../../models/bet.model.js";

@Component({
  selector: "app-bet-list",
  imports: [FormsModule, DatePipe, CurrencyPipe, DecimalPipe],
  templateUrl: "./bet-list.component.html",
  styleUrl: "./bet-list.component.scss",
})
export class BetListComponent {
  private betService = inject(BetService);

  allBets = computed(() => this.betService.bets());

  updateOutcome(bet: Bet) {
    const pnl = bet.outcome === "win" ? bet.stake * (bet.odds - 1) : -bet.stake;

    const update = { ...bet, outcome: bet.outcome, pnl };

    this.betService.bets.update((bets) =>
      bets.map((b) => (b.id === bet.id ? update : b))
    );
  }

  betClass(pnl: number): string {
    return pnl >= 0 ? "positive" : "negative";
  }

  deleteBet(id: number) {
    this.betService.deleteBet(id);
  }

  trackByBetId(index: number, bet: Bet): number {
    return bet.id;
  }
}
