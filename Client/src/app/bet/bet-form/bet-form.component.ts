import { Component, inject } from "@angular/core";
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Bet } from "../../models/bet.model.js";
import { BetService } from "../../services/bet.service.js";

@Component({
  selector: "app-bet-form",
  imports: [ReactiveFormsModule],
  templateUrl: "./bet-form.component.html",
  styleUrl: "./bet-form.component.scss",
})
export class BetFormComponent {
  private betService = inject(BetService);
  today = new Date().toISOString().split("T")[0];

  form = new FormGroup({
    date: new FormControl(this.today, { validators: [Validators.required] }),
    home: new FormControl("", { validators: [Validators.required] }),
    away: new FormControl("", { validators: [Validators.required] }),
    odds: new FormControl("", {
      validators: [Validators.required, Validators.min(1.005)],
    }),
    stake: new FormControl("", {
      validators: [Validators.required, Validators.min(1)],
    }),
  });

  onSubmit() {
    const date = this.form.controls.date.value!;
    const homeTeam = this.form.controls.home.value!;
    const awayTeam = this.form.controls.away.value!;
    const odds = this.form.controls.odds.value!;
    const stake = this.form.controls.stake.value!;

    const match = `${homeTeam} vs ${awayTeam}`;

    const betData: Bet = {
      id: Math.random(),
      date: date,
      match: match,
      stake: Number(stake),
      odds: Number(odds),
      // TODO: set pnl
      pnl: 0,
      outcome: "pending",
    };

    if (this.form.valid) {
      this.betService.addBet(betData);
      this.form.patchValue({
        home: "",
        away: "",
        date: new Date().toISOString().slice(0, 10),
        stake: "",
        odds: "",
      });
    }
  }
}
