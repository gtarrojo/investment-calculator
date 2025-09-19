import { Component } from "@angular/core";
import { HeaderComponent } from "./header/header.component";
import { UserInputComponent } from "./user-input/user-input.component";
import { ResultComponent } from "./result/result.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [HeaderComponent, UserInputComponent, ResultComponent],
  templateUrl: "./app.component.html",
})
export class AppComponent {}
