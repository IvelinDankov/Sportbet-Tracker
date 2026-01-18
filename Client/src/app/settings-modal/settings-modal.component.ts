import { CurrencyPipe } from "@angular/common";
import { Component, EventEmitter, input, output } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-settings-modal",
  imports: [FormsModule, CurrencyPipe],
  templateUrl: "./settings-modal.component.html",
  styleUrl: "./settings-modal.component.scss",
})
export class SettingsModalComponent {
  currentBankroll = input.required<number>();
  close = output();
  bankrollSaved = output<number>();

  bankrollInput = 1000;

  ngOnInit() {
    return this.bankrollInput >= 50 && this.bankrollInput <= 10000;
  }

  isValid() {
    return this.bankrollInput >= 50 && this.bankrollInput <= 10000;
  }

  saveBankroll() {
    this.bankrollSaved.emit(this.bankrollInput);
  }

  closeModal(event?: MouseEvent) {
    if (event && event.target === event.currentTarget) return;

    this.close.emit();
  }
}
