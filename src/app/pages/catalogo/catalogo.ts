import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from "@angular/core";
import { Router, RouterLink } from "@angular/router";
import { Amostra } from "../../components/amostra/amostra";
import { normalizar } from "../../core/texto";
import { MINERAIS } from "../../dados/minerais.data";

@Component({
  selector: "app-catalogo",
  imports: [RouterLink, Amostra],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo">// {{ total }} amostras</span>
      <h1>Catálogo</h1>
      <p>
        Cada pedra com as duas versões da história. Clique para ver o que a
        ciência diz.
      </p>
    </header>

    <div class="busca" role="search">
      <label for="busca-mineral" class="visualmente-oculto"
        >Buscar mineral</label
      >
      <input
        id="busca-mineral"
        type="search"
        placeholder="buscar por nome, fórmula ou sistema…"
        autocomplete="off"
        [value]="busca()"
        (input)="digitar($any($event.target).value)"
      />
      <span class="contagem" aria-live="polite"
        >{{ filtrados().length }} de {{ total }}</span
      >
    </div>

    <ul class="grade">
      @for (m of filtrados(); track m.id) {
        <li>
          <a class="card" [routerLink]="['/mineral', m.id]">
            <app-amostra [cor]="m.cor" [tamanho]="44" />
            <span class="nome">{{ m.nome }}</span>
            <span class="formula">{{ m.formula }}</span>
            <span class="meta"
              >dureza {{ m.dureza }} · {{ m.sistema.toLowerCase() }}</span
            >
            <span class="promessa">“{{ m.propriedadeEsoterica }}”</span>
          </a>
        </li>
      } @empty {
        <li class="vazio">
          Nenhum mineral com “{{ busca() }}”. A ciência também não encontrou.
        </li>
      }
    </ul>
  `,
  styles: `
    .busca {
      display: flex;
      gap: 12px;
      align-items: center;
      max-width: 560px;
      margin-bottom: 28px;
      padding: 0 14px;
      border: 1px solid var(--cor-borda-forte);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
    }
    .busca:focus-within {
      border-color: var(--cor-destaque);
    }
    input {
      flex: 1;
      min-width: 0;
      height: 48px;
      border: 0;
      background: none;
      outline: none;
    }
    .contagem {
      font-family: var(--fonte-mono);
      font-size: 12px;
      color: var(--cor-texto-secundario);
      white-space: nowrap;
    }
    .grade {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 14px;
      list-style: none;
    }
    .card {
      display: grid;
      gap: 6px;
      align-content: start;
      height: 100%;
      padding: 20px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
      color: var(--cor-texto);
      text-decoration: none;
      transition:
        border-color 0.15s,
        transform 0.15s;
    }
    .card:hover {
      border-color: var(--cor-destaque-borda);
      transform: translateY(-2px);
    }
    .nome {
      margin-top: 8px;
      font-size: 19px;
      font-weight: 600;
    }
    .formula,
    .meta {
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-texto-secundario);
    }
    .formula {
      color: var(--cor-destaque);
    }
    .promessa {
      margin-top: 6px;
      font-size: 14px;
      font-style: italic;
      color: var(--cor-texto-secundario);
    }
    .vazio {
      color: var(--cor-texto-secundario);
    }
  `,
})
export class Catalogo {
  private readonly router = inject(Router);
  protected readonly total = MINERAIS.length;

  /** ?q= na URL: a busca vira link compartilhável */
  readonly q = input<string>();
  protected readonly busca = linkedSignal(() => this.q() ?? "");

  protected readonly filtrados = computed(() => {
    const termo = normalizar(this.busca());
    if (!termo) return MINERAIS;
    return MINERAIS.filter((m) =>
      normalizar(`${m.nome} ${m.formula} ${m.sistema}`).includes(termo),
    );
  });

  protected digitar(valor: string) {
    this.busca.set(valor);
    this.router.navigate([], {
      queryParams: { q: valor || null },
      replaceUrl: true,
    });
  }
}
