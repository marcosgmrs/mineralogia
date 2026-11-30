import { Component, input } from "@angular/core";

/**
 * Amostra do mineral: um prisma hexagonal na cor da pedra.
 * Decorativa (aria-hidden): o nome do mineral já está no texto ao lado.
 */
@Component({
  selector: "app-amostra",
  template: `
    <svg
      viewBox="0 0 40 40"
      [attr.width]="tamanho()"
      [attr.height]="tamanho()"
      aria-hidden="true"
    >
      <path d="M20 3 34.7 11.5v17L20 37 5.3 28.5v-17z" [attr.fill]="cor()" />
      <path d="M20 3 34.7 11.5 20 20 5.3 11.5z" fill="#fff" opacity="0.22" />
      <path
        d="M20 20v17"
        stroke="#000"
        stroke-opacity="0.18"
        stroke-width="1"
      />
      <path
        d="M20 3 34.7 11.5v17L20 37 5.3 28.5v-17z"
        fill="none"
        stroke="currentColor"
        stroke-opacity="0.35"
        stroke-width="1.2"
        stroke-linejoin="round"
      />
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      color: var(--cor-texto);
    }
  `,
})
export class Amostra {
  readonly cor = input.required<string>();
  readonly tamanho = input(40);
}
