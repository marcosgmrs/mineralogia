<div align="center">

<a href="https://mineralogia.os.eti.br">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/marca/banner-claro.png">
    <img src="docs/marca/banner-escuro.png" alt="mineralogia — minerais têm propriedades reais. Energias, nem tanto." width="100%">
  </picture>
</a>

<br><br>

<a href="https://mineralogia.os.eti.br"><img src="https://img.shields.io/badge/mineralogia.os.eti.br-0a0a0a?style=for-the-badge&logo=angular&logoColor=a78bfa" alt="Site"/></a>
<a href="https://github.com/marcosgmrs/mineralogia/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/marcosgmrs/mineralogia/ci.yml?style=for-the-badge&label=CI&labelColor=0a0a0a&color=a78bfa" alt="CI"/></a>
<a href="https://marc.os.eti.br"><img src="https://img.shields.io/badge/feito_por-marc.os-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=c8b560" alt="marc.os"/></a>

</div>

> *"Qual a função da ferrita?"*
> *"Afastar as energias ruins."*
> — numa aula de mineralogia, seguido de risadas

## O que é

Um catálogo honesto de minerais: de um lado, o que a geologia comprova (fórmula, dureza,
sistema cristalino); do outro, o que o mercado esotérico vende, com um comentário sincero.
Não somos contra o misticismo. Somos contra vender quartzo por R$ 200 dizendo que cura depressão.

- **Catálogo** com busca (ignora acentos; a busca fica no endereço: `/catalogo?q=quartzo`)
- **Página de cada mineral**, com a ciência revelada sob demanda
- **Quiz "ciência ou papo?"**: 10 afirmações sorteadas do próprio catálogo a cada rodada
- A **ferrita** da piada original está no catálogo, com a explicação de verdade

⚠️ *Procure um médico, não uma cristaloterapeuta.*

## Stack

**Angular 22** (standalone, signals, rotas com lazy loading, sem zone.js) · CSS puro ·
**Vitest** · **Vercel** (com CSP) · **GitHub Actions**. Tema claro/escuro, tamanho do texto e
alto contraste, da família visual [marc·os](https://marc.os.eti.br)
([`docs/IDENTIDADE.md`](docs/IDENTIDADE.md)).

## Rodando

```bash
npm install
npm start          # http://localhost:4200
npm test           # inclui o contrato do catálogo
npx ng build
```

Para incluir um mineral, edite `src/app/dados/minerais.data.ts`: o quiz se atualiza sozinho.

## Autores

| Autor | |
|---|---|
| Marcos Guimarães | [@marcosgmrs](https://github.com/marcosgmrs) · [marc.os.eti.br](https://marc.os.eti.br) |
| Henrique Ramos | coautor da piada original · [@henriqueramos](https://github.com/henriqueramos) |
| Vistructa | [@Vistructa](https://github.com/Vistructa) |
