import {
  Component,
  OnInit,
  signal,
  ChangeDetectionStrategy,
} from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { MineraisService, Mineral } from "../../services/minerais";

@Component({
  selector: "app-mineral-detalhe",
  imports: [RouterLink],
  templateUrl: "./mineral-detalhe.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./mineral-detalhe.css",
})
export class MineralDetalhe implements OnInit {
  mineral = signal<Mineral | null>(null);
  mostrarCiencia = signal(false);

  constructor(
    private route: ActivatedRoute,
    private mineraisService: MineraisService,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    const mineral = this.mineraisService.getMineralById(id);
    this.mineral.set(mineral ?? null);
  }

  revelar(): void {
    this.mostrarCiencia.set(true);
  }
}
