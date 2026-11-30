import { Component, computed, signal } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Afirmacao, AFIRMACOES } from "../../dados/minerais.data";

const POR_RODADA = 10;

/** Embaralha (Fisher–Yates) e pega as primeiras: cada rodada é diferente */
function sortear(lista: Afirmacao[], n: number): Afirmacao[] {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia.slice(0, n);
}

@Component({
  selector: "app-quiz",
  imports: [RouterLink],
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo"
        >// {{ total }} afirmações por rodada, sorteadas do catálogo</span
      >
      <h1>Ciência ou papo?</h1>
      <p>
        Leia a afirmação e decida: é o que a geologia comprova ou o que a loja
        esotérica vende?
      </p>
    </header>

    @if (!terminou()) {
      @let p = atual();
      <section class="cartao" aria-labelledby="pergunta">
        <p class="progresso">
          <span class="sobretitulo"
            >pergunta {{ indice() + 1 }} de {{ total }}</span
          >
          <span class="pontos"
            >{{ pontos() }} {{ pontos() === 1 ? "ponto" : "pontos" }}</span
          >
        </p>
        <div class="barra" aria-hidden="true">
          <span [style.width.%]="(indice() / total) * 100"></span>
        </div>
        <p class="mineral">{{ p.mineral }}</p>
        <p id="pergunta" class="afirmacao">“{{ p.texto }}”</p>

        <div class="opcoes" role="group" aria-label="Sua resposta">
          <button
            type="button"
            class="btn"
            [disabled]="resposta() !== null"
            (click)="responder('cientifica')"
          >
            Ciência
          </button>
          <button
            type="button"
            class="btn"
            [disabled]="resposta() !== null"
            (click)="responder('esoterica')"
          >
            Papo esotérico
          </button>
        </div>

        <div class="retorno" aria-live="polite">
          @if (resposta() !== null) {
            <p [class]="acertou() ? 'certo' : 'errado'">
              {{ acertou() ? "Acertou." : "Errou." }}
              Era {{ p.tipo === "cientifica" ? "ciência" : "papo esotérico" }}.
            </p>
            <button type="button" class="btn btn-primario" (click)="proxima()">
              {{ indice() + 1 < total ? "Próxima" : "Ver resultado" }}
            </button>
          }
        </div>
      </section>
    } @else {
      <section class="cartao final" aria-live="polite">
        <p class="sobretitulo">// resultado</p>
        <p class="placar">{{ pontos() }}/{{ total }}</p>
        <p class="veredito">{{ veredito() }}</p>
        <div class="opcoes">
          <button type="button" class="btn btn-primario" (click)="reiniciar()">
            Jogar de novo
          </button>
          <a routerLink="/catalogo" class="btn">Estudar o catálogo</a>
        </div>
      </section>
    }
  `,
  styles: `
    .cartao {
      display: grid;
      gap: 16px;
      max-width: 680px;
      padding: 28px;
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      background: var(--cor-fundo-card);
    }
    .progresso {
      display: flex;
      justify-content: space-between;
      gap: 12px;
    }
    .pontos {
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-texto-secundario);
    }
    .mineral {
      font-family: var(--fonte-mono);
      font-size: 14px;
      color: var(--cor-destaque);
    }
    .afirmacao {
      font-size: 21px;
      line-height: 1.5;
    }
    .opcoes {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .opcoes .btn:disabled {
      opacity: 0.5;
      cursor: default;
    }
    .retorno {
      display: grid;
      gap: 12px;
      justify-items: start;
      min-height: 4px;
    }
    .certo {
      color: var(--cor-sucesso);
      font-weight: 600;
    }
    .errado {
      color: #f87171;
      font-weight: 600;
    }
    :host-context([data-tema="claro"]) .errado {
      color: #b91c1c;
    }
    .placar {
      font-family: var(--fonte-mono);
      font-size: 56px;
      font-weight: 500;
      line-height: 1;
    }
    .veredito {
      font-size: 18px;
      color: var(--cor-texto-secundario);
    }
  `,
})
export class Quiz {
  protected readonly total = Math.min(POR_RODADA, AFIRMACOES.length);
  protected readonly rodada = signal(sortear(AFIRMACOES, this.total));
  protected readonly indice = signal(0);
  protected readonly pontos = signal(0);
  protected readonly resposta = signal<Afirmacao["tipo"] | null>(null);
  protected readonly terminou = signal(false);

  protected readonly atual = computed(() => this.rodada()[this.indice()]);
  protected readonly acertou = computed(
    () => this.resposta() === this.atual().tipo,
  );

  protected readonly veredito = computed(() => {
    const nota = this.pontos() / this.total;
    if (nota === 1) return "Geólogo(a) honorário(a). Ciência 1 × 0 misticismo.";
    if (nota >= 0.7) return "Impressionante. Você claramente leu os rótulos.";
    if (nota >= 0.5)
      return "Razoável. O mercado esotérico agradece a sua confusão.";
    if (nota >= 0.3)
      return "Hmm. Talvez uma ametista ajude na clareza mental. (Não ajuda.)";
    return "Parabéns: você é o público-alvo das lojas esotéricas.";
  });

  protected responder(tipo: Afirmacao["tipo"]) {
    if (this.resposta() !== null) return;
    this.resposta.set(tipo);
    if (tipo === this.atual().tipo) this.pontos.update((p) => p + 1);
  }

  protected proxima() {
    if (this.indice() + 1 >= this.total) {
      this.terminou.set(true);
      return;
    }
    this.indice.update((i) => i + 1);
    this.resposta.set(null);
  }

  protected reiniciar() {
    this.rodada.set(sortear(AFIRMACOES, this.total));
    this.indice.set(0);
    this.pontos.set(0);
    this.resposta.set(null);
    this.terminou.set(false);
  }
}
