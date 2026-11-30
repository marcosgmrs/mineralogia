// Contrato do catálogo: se o formato regredir, o teste diz o que corrigir.
import { AFIRMACOES, MINERAIS } from "./minerais.data";

describe("Catálogo de minerais", () => {
  it("ids únicos e positivos (fazem parte da URL /mineral/:id)", () => {
    const ids = MINERAIS.map((m) => m.id);
    expect(new Set(ids).size, "ids repetidos").toBe(ids.length);
    for (const id of ids)
      expect(Number.isInteger(id) && id > 0, `id ${id}`).toBe(true);
  });

  it("todo mineral tem os dois lados da história preenchidos", () => {
    for (const m of MINERAIS) {
      for (const campo of [
        "propriedadeEsoterica",
        "piada",
        "propriedadeCientifica",
        "curiosidade",
      ] as const) {
        expect(
          m[campo].trim().length,
          `${m.nome}: ${campo} vazio`,
        ).toBeGreaterThan(15);
      }
      expect(m.cor, `${m.nome}: cor`).toMatch(/^#[0-9a-f]{6}$/i);
    }
  });

  it("dureza dentro da escala de Mohs (1 a 10)", () => {
    for (const m of MINERAIS) {
      expect(m.dureza, m.nome).toBeGreaterThanOrEqual(1);
      expect(m.dureza, m.nome).toBeLessThanOrEqual(10);
    }
  });

  it("o quiz tem uma afirmação de cada tipo por mineral", () => {
    expect(AFIRMACOES.length).toBe(MINERAIS.length * 2);
    expect(AFIRMACOES.filter((a) => a.tipo === "cientifica").length).toBe(
      MINERAIS.length,
    );
  });
});
