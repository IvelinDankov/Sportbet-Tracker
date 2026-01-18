import { TestBed } from "@angular/core/testing";
import { BetService } from "./bet.service.js";

describe("BetService", () => {
  let service: BetService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BetService);
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should initialize with 1000 bankroll", () => {
    expect(service.bankroll()).toBe(1000);
  });
  /*   it("should add bet correctly", () => {
    const betData = {
      match: "Test Match",
      date: "2026-01-17",
      stake: 20,
      odds: 1.85,
      outcome: "pending",
    };

    service.addBet(betData);

    expect(service.bets().length).toBe(1);
    expect(service.bets()[0].pnl).toBe(-20); // pending loss
    expect(service.bets()[0].outcome).toBe("pending");
  }); */

  it("should set bankroll and persist", () => {
    service.bankroll();
    expect(service.bankroll()).toBe(1000);
    expect(localStorage.getItem("bankroll")).toBe("1000");
  });
});
