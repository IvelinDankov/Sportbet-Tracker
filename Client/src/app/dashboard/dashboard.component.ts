import { Component, computed, inject } from "@angular/core";
import { BetService } from "../services/bet.service.js";
import { BetFormComponent } from "../bet/bet-form/bet-form.component";
import { BetListComponent } from "../bet/bet-list/bet-list.component";
import { CurrencyPipe, DecimalPipe, PercentPipe } from "@angular/common";
import { SettingsModalComponent } from "../settings-modal/settings-modal.component";

@Component({
  selector: "app-dashboard",
  imports: [
    BetFormComponent,
    BetListComponent,
    CurrencyPipe,
    DecimalPipe,
    SettingsModalComponent,
  ],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.scss",
})
export class DashboardComponent {
  private betService = inject(BetService);

  bankroll = computed(() => this.betService.bankroll() + this.totalPnl());
  totalPnl = computed(() =>
    this.betService.bets().reduce((sum, bet) => sum + bet.pnl, 0),
  );

  winRate = computed(() => {
    const completedBets = this.betService
      .bets()
      .filter((b) => b.outcome !== "pending");

    if (completedBets.length === 0) {
      return 0;
    }

    const wins = completedBets.filter((bet) => bet.outcome === "win").length;

    return (wins / completedBets.length) * 100;
  });

  highRiskBets = computed(() => {
    const currentBankroll = this.bankroll();
    const riskThreshold = currentBankroll * 0.02; // 2% rule

    return this.betService
      .bets()
      .filter((bet) => bet.stake > riskThreshold && bet.outcome === "pending");
  });

  get maxSafeState() {
    return this.bankroll() * 0.02;
  }

  showSettings = false;

  onBankrollSaved(newAmount: number) {
    this.betService.setBankroll(newAmount);
    this.showSettings = false;
  }
}
