import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";
import { Amostra } from "../../components/amostra/amostra";
import { AFIRMACOES, MINERAIS } from "../../dados/minerais.data";

@Component({
  selector: "app-inicio",
  imports: [RouterLink, Amostra],
  template: `
    <section class="hero">
      <span class="sobretitulo">// um catálogo honesto</span>
      <h1>
        Minerais têm propriedades reais.<br />
        <span class="destaque">Energias, nem tanto.</span>
      </h1>
      <p class="lead">
        De um lado, o que a geologia comprova: fórmula, dureza, sistema
        cristalino. Do outro, o que o mercado esotérico vende. Com todo o
        respeito e nenhuma confirmação empírica.
      </p>
      <div class="cta">
        <a class="btn btn-primario" routerLink="/catalogo"
          >Explorar o catálogo</a
        >
        <a class="btn" routerLink="/quiz">Ciência ou papo? Fazer o quiz</a>
      </div>
      <ul class="vitrine" aria-hidden="true">
        @for (m of minerais; track m.id) {
          <li><app-amostra [cor]="m.cor" [tamanho]="34" /></li>
        }
      </ul>
    </section>

    <section class="lados" aria-label="Como o catálogo funciona">
      <div>
        <span class="sobretitulo">// o que a ciência diz</span>
        <p>
          Fórmula química, dureza na escala de Mohs, sistema cristalino e de
          onde a pedra vem.
        </p>
      </div>
      <div>
        <span class="sobretitulo">// o que dizem por aí</span>
        <p>
          A promessa mística, transcrita com fidelidade, e um comentário honesto
          sobre ela.
        </p>
      </div>
      <div>
        <span class="sobretitulo">// teste você</span>
        <p>
          {{ afirmacoes }} afirmações no quiz. Adivinhe qual é ciência e qual é
          papo.
        </p>
      </div>
    </section>

    <p class="aviso" role="note">
      Nenhum mineral deste site foi testado para cura de doenças, atração de
      amor ou proteção contra entidades. Procure um médico, não uma
      cristaloterapeuta.
    </p>
  `,
  styles: `
    .hero {
      display: grid;
      gap: 22px;
      max-width: 820px;
      padding: 72px 0 48px;
      animation: surgir 0.5s ease-out both;
    }
    h1 {
      font-size: clamp(34px, 5.4vw, 56px);
      line-height: 1.08;
      letter-spacing: -0.035em;
    }
    .destaque {
      color: var(--cor-destaque);
    }
    .lead {
      max-width: 60ch;
      font-size: 18px;
      color: var(--cor-texto-secundario);
    }
    .cta {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .vitrine {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
      list-style: none;
    }
    .lados {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      border: 1px solid var(--cor-borda);
      border-radius: var(--raio-grande);
      overflow: hidden;
    }
    .lados div {
      display: grid;
      gap: 8px;
      align-content: start;
      padding: 22px 24px;
    }
    .lados div + div {
      border-left: 1px solid var(--cor-borda);
    }
    .lados p {
      color: var(--cor-texto-secundario);
    }
    .aviso {
      margin-top: 40px;
      padding: 16px 20px;
      border: 1px dashed var(--cor-borda-forte);
      border-radius: var(--raio-grande);
      font-size: 14.5px;
      color: var(--cor-texto-secundario);
    }
    @media (max-width: 720px) {
      .lados {
        grid-template-columns: 1fr;
      }
      .lados div + div {
        border-left: 0;
        border-top: 1px solid var(--cor-borda);
      }
    }
  `,
})
export class Inicio {
  protected readonly minerais = MINERAIS;
  protected readonly afirmacoes = AFIRMACOES.length;
}
