import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { InvestmentDataInput } from "../investment-data.model";

@Component({
  selector: "app-user-input",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./user-input.component.html",
  styleUrl: "./user-input.component.css",
})
export class UserInputComponent {
  initial: number = 0;
  annual: number = 0;
  return: number = 0;
  duration: number = 0;

  calculate() {}
}
