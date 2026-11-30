import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RouterLink, RouterOutlet, RouterLinkActive } from "@angular/router";

@Component({
  selector: "app-root",
  imports: [RouterLink, RouterOutlet, RouterLinkActive],
  templateUrl: "./app.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./app.css",
})
export class App {}
