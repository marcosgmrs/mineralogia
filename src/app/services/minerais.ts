import { Injectable } from '@angular/core';

export interface Mineral {
  id: number
  nome: string
  formula: string
  cor: string
  dureza: number
  sistema: string
  propriedadeEsoterica: string
  piada: string
  propriedadeCientifica: string
  curiosidade: string
}

@Injectable({
  providedIn: 'root'
})
export class MineraisService {
  private minerais: Mineral[] = [
    {
      id: 1,
      nome: 'Ametista',
      formula: 'SiO₂',
      cor: '#9B59B6',
      dureza: 7,
      sistema: 'Trigonal',
      propriedadeEsoterica: 'Afasta energias negativas, cura a ansiedade e conecta você com o universo.',
      piada: 'Testamos em laboratório. O universo não atendeu.',
      propriedadeCientifica: 'Variedade de quartzo com coloração roxa causada por impurezas de ferro e irradiação natural. Dureza 7 na escala de Mohs.',
      curiosidade: 'A palavra vem do grego "amethystos" — não embriagado. Gregos acreditavam que evitava ressaca. Spoiler: não evita.'
    },
    {
      id: 2,
      nome: 'Quartzo Rosa',
      formula: 'SiO₂',
      cor: '#FFB6C1',
      dureza: 7,
      sistema: 'Trigonal',
      propriedadeEsoterica: 'Atrai o amor verdadeiro, cura o coração partido e harmoniza relacionamentos.',
      piada: 'Vendemos 2 milhões de unidades. Divorciados continuam divorciados.',
      propriedadeCientifica: 'Quartzo com coloração rosa causada por traços de titânio, manganês ou ferro. Translúcido a transparente.',
      curiosidade: 'A cor pode desaparecer com exposição prolongada ao sol — ao contrário do amor verdadeiro, que dizem ser eterno.'
    },
    {
      id: 3,
      nome: 'Pirita',
      formula: 'FeS₂',
      cor: '#F4D03F',
      dureza: 6.5,
      sistema: 'Cúbico',
      propriedadeEsoterica: 'Atrai prosperidade, abundância e proteção financeira. O ouro dos cristais.',
      piada: 'Também chamada de "ouro dos tolos". A coincidência não é nossa.',
      propriedadeCientifica: 'Sulfeto de ferro com brilho metálico dourado. Frequentemente confundida com ouro por sua aparência similar.',
      curiosidade: 'Ao ser golpeada produz faíscas — daí o nome, do grego "pyr" (fogo). Mais útil para acender fogueiras do que para ficar rico.'
    },
    {
      id: 4,
      nome: 'Obsidiana',
      formula: 'SiO₂ + impurezas',
      cor: '#2C3E50',
      dureza: 5.5,
      sistema: 'Amorfo',
      propriedadeEsoterica: 'Proteção psíquica poderosa, afasta entidades e bloqueia energias malignas.',
      piada: 'Entidades consultadas preferem não comentar.',
      propriedadeCientifica: 'Vidro vulcânico formado pelo resfriamento rápido de lava. Não é um mineral — é rocha ígnea extrusiva.',
      curiosidade: 'Usada por povos antigos para fazer facas e pontas de flecha. Proteção real, comprovada arqueologicamente.'
    },
    {
      id: 5,
      nome: 'Selenita',
      formula: 'CaSO₄·2H₂O',
      cor: '#F8F9FA',
      dureza: 2,
      sistema: 'Monoclínico',
      propriedadeEsoterica: 'Purifica ambientes, limpa outros cristais e conecta com planos superiores.',
      piada: 'Dureza 2. Se cair no chão, vai precisar de outro cristal para se recuperar.',
      propriedadeCientifica: 'Variedade de gipsita com cristais transparentes laminares. Extremamente macia — pode ser riscada com a unha.',
      curiosidade: 'O nome vem de Selene, deusa grega da lua. Dissolve em água quente — cuidado ao purificar com água.'
    },
    {
      id: 6,
      nome: 'Turmalina Negra',
      formula: 'NaFe₃Al₆(BO₃)₃Si₆O₁₈(OH)₄',
      cor: '#1a1a1a',
      dureza: 7.5,
      sistema: 'Trigonal',
      propriedadeEsoterica: 'A maior protetora do reino mineral. Cria escudo energético contra qualquer negatividade.',
      piada: 'Escudo energético não detectado por nenhum equipamento. A busca continua.',
      propriedadeCientifica: 'Silicato complexo com ferro. Piezoelétrica e piroelétrica — gera carga elétrica sob pressão ou temperatura.',
      curiosidade: 'Essa sim tem propriedade física real e mensurável — eletricidade. Não é bem um escudo, mas é algo.'
    },
    {
      id: 7,
      nome: 'Citrino',
      formula: 'SiO₂',
      cor: '#F39C12',
      dureza: 7,
      sistema: 'Trigonal',
      propriedadeEsoterica: 'Cristal da abundância e da alegria. Manifesta prosperidade e pensamentos positivos.',
      piada: 'A maioria dos citrinos vendidos são ametistas aquecidas. Prosperidade garantida — para o vendedor.',
      propriedadeCientifica: 'Quartzo com coloração amarela a alaranjada por traços de ferro. Natural é raro — a maioria é ametista tratada termicamente.',
      curiosidade: 'O aquecimento a 470°C transforma ametista em citrino artificial. Mesmo mineral, cor diferente, preço diferente.'
    },
    {
      id: 8,
      nome: 'Labradorita',
      formula: 'NaAlSi₃O₈ / CaAl₂Si₂O₈',
      cor: '#2E86AB',
      dureza: 6,
      sistema: 'Triclínico',
      propriedadeEsoterica: 'Pedra da magia e transformação. Desperta poderes intuitivos e protege a aura.',
      piada: 'Poderes intuitivos não testados. A aura, idem.',
      propriedadeCientifica: 'Feldspato com efeito óptico chamado labradorescência — jogo de cores causado por interferência de luz em camadas internas.',
      curiosidade: 'O efeito de cores é puramente físico — interferência de ondas de luz. Magia real da óptica, sem precisar de aura.'
    }
  ]

  getMinerais(): Mineral[] {
    return this.minerais
  }

  getMineralById(id: number): Mineral | undefined {
    return this.minerais.find(m => m.id === id)
  }
}