import { Component, computed, inject } from "@angular/core";
import { BetService } from "../services/bet.service.js";
import { BetFormComponent } from "../bet/bet-form/bet-form.component";
import { BetListComponent } from "../bet/bet-list/bet-list.component";

@Component({
  selector: "app-dashboard",
  imports: [BetFormComponent, BetListComponent],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.scss",
})
export class DashboardComponent {
  private betService = inject(BetService);

  bankRoll = computed(() => this.betService.bankroll());
  totalPnl = computed(() => this.betService.totalPnl());
  winRate = computed(() => this.betService.winRate());
  riskLevel = computed(() => this.betService.riskLevel());
}
