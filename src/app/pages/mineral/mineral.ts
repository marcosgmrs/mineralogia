import { Component, computed, input, linkedSignal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Amostra } from "../../components/amostra/amostra";
import { Passo, Trilha } from "../../components/trilha/trilha";
import { MINERAIS } from "../../dados/minerais.data";

@Component({
  selector: "app-mineral",
  imports: [RouterLink, Amostra, Trilha],
  template: `
    @if (mineral(); as m) {
      <header class="topo">
        <app-trilha [passos]="passos()" />
        <div class="titulo">
          <app-amostra [cor]="m.cor" [tamanho]="72" />
          <div>
            <h1>{{ m.nome }}</h1>
            <p class="formula">{{ m.formula }}</p>
            <p class="meta">
              <span class="etiqueta etiqueta-neutra"
                >dureza {{ m.dureza }}</span
              >
              <span class="etiqueta etiqueta-neutra">{{
                m.sistema.toLowerCase()
              }}</span>
            </p>
          </div>
        </div>
      </header>

      <div class="lados">
        <section class="lado esoterico" aria-labelledby="dizem">
          <p class="sobretitulo">// o que dizem por aí</p>
          <h2 id="dizem">A promessa</h2>
          <p class="texto">“{{ m.propriedadeEsoterica }}”</p>
          <p class="piada">{{ m.piada }}</p>
        </section>

        <section class="lado cientifico" aria-labelledby="ciencia">
          <p class="sobretitulo">// o que a ciência diz</p>
          <h2 id="ciencia">Os fatos</h2>
          <button
            type="button"
            class="btn revelar"
            [attr.aria-expanded]="revelado()"
            aria-controls="fatos"
            (click)="revelado.set(!revelado())"
          >
            {{
              revelado() ? "Esconder a ciência" : "Revelar a verdade científica"
            }}
          </button>
          <div id="fatos" [hidden]="!revelado()">
            <p class="texto">{{ m.propriedadeCientifica }}</p>
            <div class="curiosidade">
              <p class="sobretitulo">curiosidade</p>
              <p>{{ m.curiosidade }}</p>
            </div>
          </div>
        </section>
      </div>

      <nav class="vizinhos" aria-label="Outros minerais">
        @if (anterior(); as a) {
          <a [routerLink]="['/mineral', a.id]">← {{ a.nome }}</a>
        }
        @if (proximo(); as p) {
          <a [routerLink]="['/mineral', p.id]" class="direita"
            >{{ p.nome }} →</a
          >
        }
      </nav>
    } @else {
      <div class="pagina-topo">
        <app-trilha [passos]="passos()" />
        <h1>Mineral não encontrado</h1>
        <p>
          Talvez tenha sido levado para “limpar as energias”. Veja o catálogo
          completo.
        </p>
        <a
          routerLink="/catalogo"
          class="btn btn-primario"
          style="justify-self: start"
          >Ver o catálogo</a
        >
      </div>
    }
  `,
  styles: `
    .topo {
      display: grid;
      gap: 24px;
      padding: 40px 0 32px;
    }
    .titulo {
      display: flex;
      gap: 22px;
      align-items: center;
    }
    h1 {
      font-size: clamp(32px, 5vw, 48px);
    }
    .formula {
      font-family: var(--fonte-mono);
      font-size: 18px;
      color: var(--cor-destaque);
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }
    .lados {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .lado {
      display: grid;
      gap: 12px;
      align-content: start;
      padding: 26px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
    }
    .cientifico {
      border-color: var(--cor-destaque-borda);
    }
    h2 {
      font-size: 22px;
    }
    .texto {
      font-size: 17px;
    }
    .esoterico .texto {
      font-style: italic;
    }
    .piada {
      padding-top: 12px;
      border-top: 1px solid var(--cor-borda);
      color: var(--cor-texto-secundario);
    }
    .revelar {
      justify-self: start;
    }
    #fatos {
      display: grid;
      gap: 14px;
    }
    #fatos[hidden] {
      display: none;
    }
    .curiosidade {
      display: grid;
      gap: 4px;
      padding: 14px 16px;
      border-radius: var(--raio);
      background: var(--cor-destaque-suave);
    }
    .vizinhos {
      display: flex;
      gap: 16px;
      margin-top: 32px;
      font-family: var(--fonte-mono);
      font-size: 14px;
    }
    .direita {
      margin-left: auto;
    }
    @media (max-width: 760px) {
      .lados {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class MineralPagina {
  /** :id da rota (withComponentInputBinding) */
  readonly id = input.required<string>();

  private readonly indice = computed(() =>
    MINERAIS.findIndex((m) => m.id === Number(this.id())),
  );
  protected readonly mineral = computed(() => MINERAIS[this.indice()]);
  protected readonly anterior = computed(() =>
    this.indice() > 0 ? MINERAIS[this.indice() - 1] : undefined,
  );
  protected readonly proximo = computed(() =>
    this.indice() >= 0 ? MINERAIS[this.indice() + 1] : undefined,
  );

  /** Volta a esconder a ciência quando o mineral muda */
  protected readonly revelado = linkedSignal({
    source: this.id,
    computation: () => false,
  });

  protected readonly passos = computed<Passo[]>(() => [
    { rotulo: "Catálogo", link: "/catalogo" },
    { rotulo: this.mineral()?.nome ?? "Não encontrado" },
  ]);
}
