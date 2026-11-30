import {
  Component,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { MineraisService, Mineral } from "../../services/minerais";

@Component({
  selector: "app-catalogo",
  imports: [RouterLink],
  templateUrl: "./catalogo.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./catalogo.css",
})
export class Catalogo implements OnInit {
  minerais = signal<Mineral[]>([]);

  constructor(private mineraisService: MineraisService) {}

  ngOnInit(): void {
    this.minerais.set(this.mineraisService.getMinerais());
  }
}
