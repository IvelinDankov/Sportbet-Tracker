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
  betService = inject(BetService);

  allBets = computed(() => this.betService.bets());

  betClass(pnl: number) {}

  updateOutcome(betId: number, outcome: "win" | "loss" | "pending") {
    this.betService.updateOutcome(betId, outcome as "win" | "loss");
  }

  onDeleteBet(id: number) {
    this.betService.deleteBet(id);
  }
}
