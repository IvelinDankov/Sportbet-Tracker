import { Component, inject } from "@angular/core";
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

  bankRoll = this.betService.bankroll();
  totalPnl = this.betService.totalPnl();
  winRate = this.betService.winRate();
  riskLevel = this.betService.reskLevel();
}
