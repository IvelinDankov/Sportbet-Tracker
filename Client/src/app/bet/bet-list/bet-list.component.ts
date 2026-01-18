import { Component, computed, inject, OnInit } from "@angular/core";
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
export class BetListComponent implements OnInit {
  betService = inject(BetService);

  allBets = computed(() => this.betService.bets());

  ngOnInit(): void {
    console.log("🚀 Start: currentPage=", this.betService.currentPage());
    console.log("🚀 All bets:", this.betService.bets().length);
    console.log("🚀 Paginated:", this.betService.paginatedBets().length);
  }

  betClass(pnl: number) {}

  updateOutcome(betId: number, outcome: "win" | "loss" | "pending") {
    this.betService.updateOutcome(betId, outcome as "win" | "loss");
  }

  onDeleteBet(id: number) {
    this.betService.deleteBet(id);
  }

  goToPage(page: number) {
    this.betService.goToPage(page);
  }

  prevPage() {
    this.goToPage(this.betService.currentPage() - 1);
  }

  nextPage() {
    this.goToPage(this.betService.currentPage() + 1);
  }

  getPages(): number[] {
    const total = this.betService.totalPages();
    const current = this.betService.currentPage();
    const pages: number[] = [];

    // Показва 5 страници около текущата
    const start = Math.max(1, current - 2);
    const end = Math.min(total, current + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  }
}
