import {
  Component,
  signal,
  computed,
  ChangeDetectionStrategy,
} from "@angular/core";

interface Pergunta {
  mineral: string;
  afirmacao: string;
  tipo: "esoterica" | "cientifica";
}

@Component({
  selector: "app-quiz",
  imports: [],
  templateUrl: "./quiz.html",
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: "./quiz.css",
})
export class Quiz {
  perguntas: Pergunta[] = [
    {
      mineral: "Ametista",
      afirmacao: "Afasta energias negativas e conecta você com o universo.",
      tipo: "esoterica",
    },
    {
      mineral: "Ametista",
      afirmacao:
        "Variedade de quartzo com coloração roxa causada por impurezas de ferro e irradiação natural.",
      tipo: "cientifica",
    },
    {
      mineral: "Pirita",
      afirmacao:
        "Também chamada de ouro dos tolos — sulfeto de ferro com brilho metálico dourado.",
      tipo: "cientifica",
    },
    {
      mineral: "Pirita",
      afirmacao: "Atrai prosperidade, abundância e proteção financeira.",
      tipo: "esoterica",
    },
    {
      mineral: "Selenita",
      afirmacao:
        "Purifica ambientes e limpa outros cristais de energias negativas.",
      tipo: "esoterica",
    },
    {
      mineral: "Selenita",
      afirmacao:
        "Variedade de gipsita extremamente macia — pode ser riscada com a unha.",
      tipo: "cientifica",
    },
    {
      mineral: "Turmalina Negra",
      afirmacao:
        "Cria escudo energético contra qualquer negatividade e entidades.",
      tipo: "esoterica",
    },
    {
      mineral: "Turmalina Negra",
      afirmacao: "Silicato complexo com ferro — piezoelétrica e piroelétrica.",
      tipo: "cientifica",
    },
  ];

  indiceAtual = signal(0);
  pontos = signal(0);
  respostaAtual = signal<"esoterica" | "cientifica" | null>(null);
  finalizado = signal(false);

  get perguntaAtual() {
    return this.perguntas[this.indiceAtual()];
  }

  get total() {
    return this.perguntas.length;
  }

  responder(tipo: "esoterica" | "cientifica"): void {
    if (this.respostaAtual() !== null) return;

    this.respostaAtual.set(tipo);

    if (tipo === this.perguntaAtual.tipo) {
      this.pontos.set(this.pontos() + 1);
    }
  }

  proxima(): void {
    if (this.indiceAtual() + 1 >= this.total) {
      this.finalizado.set(true);
    } else {
      this.indiceAtual.set(this.indiceAtual() + 1);
      this.respostaAtual.set(null);
    }
  }

  reiniciar(): void {
    this.indiceAtual.set(0);
    this.pontos.set(0);
    this.respostaAtual.set(null);
    this.finalizado.set(false);
  }

  get mensagemFinal(): string {
    const p = this.pontos();
    if (p === 8) return "Geólogo(a) honorário(a). Ciência: 1 × Misticismo: 0.";
    if (p >= 6) return "Impressionante. Você claramente leu os rótulos.";
    if (p >= 4) return "Razoável. O mercado esotérico agradece sua confusão.";
    if (p >= 2)
      return "Hmm. Talvez precise de uma ametista para clareza mental.";
    return "Parabéns — você é o público-alvo das lojas esotéricas.";
  }
}
