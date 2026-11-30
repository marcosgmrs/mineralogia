import { Component } from "@angular/core";
import { SITE } from "../../site.config";

@Component({
  selector: "app-sobre",
  template: `
    <header class="pagina-topo">
      <span class="sobretitulo"
        >// a origem científica de uma piada geológica</span
      >
      <h1>Sobre</h1>
    </header>

    <div class="colunas">
      <section class="texto">
        <blockquote>
          <p>— Qual a função da ferrita?</p>
          <p>— Afastar as energias ruins.</p>
          <footer>numa aula de mineralogia, seguido de risadas</footer>
        </blockquote>
        <p>
          Entre a geologia e o humor nasceu a ideia de um catálogo que mostrasse
          os dois lados: o que a ciência comprova e o que o mercado esotérico
          vende. A ferrita, aliás, está no catálogo, com a explicação de
          verdade.
        </p>
        <p>
          Não somos contra o misticismo. Somos contra vender quartzo por R$ 200
          dizendo que cura depressão. Este site é um exercício de Angular e, de
          quebra, um manifesto bem-humorado pela alfabetização científica.
        </p>
        <p class="aviso">Procure um médico, não uma cristaloterapeuta.</p>
      </section>

      <aside class="lateral">
        <section aria-labelledby="autores">
          <h2 id="autores" class="sobretitulo">// geólogos não formados</h2>
          <ul class="autores">
            <li>
              <strong>Marcos Guimarães</strong>
              <span
                >desenvolvimento ·
                <a [href]="site.autorUrl">marc.os.eti.br</a></span
              >
            </li>
            <li>
              <strong>Henrique Ramos</strong>
              <span
                >coautor da piada original ·
                <a
                  href="https://github.com/henriqueramos"
                  target="_blank"
                  rel="noopener noreferrer"
                  >github.com/henriqueramos</a
                ></span
              >
            </li>
          </ul>
        </section>
        <section aria-labelledby="feito">
          <h2 id="feito" class="sobretitulo">// feito com</h2>
          <p>
            Angular 22 (signals, rotas com lazy loading), CSS puro, Vitest e
            Vercel. Tema claro e escuro, tamanho do texto e alto contraste, da
            família visual
            <a [href]="site.autorUrl">marc·os</a>.
          </p>
          <a [href]="site.repositorio" target="_blank" rel="noopener noreferrer"
            >Código no GitHub ↗</a
          >
        </section>
      </aside>
    </div>
  `,
  styles: `
    .colunas {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 48px;
    }
    .texto {
      display: grid;
      gap: 16px;
      align-content: start;
      font-size: 17px;
    }
    blockquote {
      display: grid;
      gap: 4px;
      padding: 20px 24px;
      border-left: 3px solid var(--cor-destaque-fundo);
      border-radius: var(--raio);
      background: var(--cor-fundo-card);
      font-size: 20px;
    }
    blockquote footer {
      margin-top: 6px;
      font-family: var(--fonte-mono);
      font-size: 13px;
      color: var(--cor-texto-secundario);
    }
    .aviso {
      font-weight: 600;
    }
    .lateral {
      display: grid;
      gap: 28px;
      align-content: start;
    }
    .lateral section {
      display: grid;
      gap: 10px;
    }
    .autores {
      display: grid;
      gap: 12px;
      list-style: none;
    }
    .autores li {
      display: grid;
      gap: 2px;
    }
    .autores span {
      font-size: 14px;
      color: var(--cor-texto-secundario);
    }
    .lateral p {
      color: var(--cor-texto-secundario);
    }
    /* Links no meio do texto: sublinhados, para não depender só da cor */
    .autores a,
    .lateral p a {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    @media (max-width: 760px) {
      .colunas {
        grid-template-columns: 1fr;
      }
    }
  `,
})
export class Sobre {
  protected readonly site = SITE;
}
