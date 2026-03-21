import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Gemas do Destino');
  
  // Dados dos cristais - o coração do nosso app
  cristais = [
    { nome: 'Quartzo Rosa', uso: 'Amor próprio e cura emocional', origem: 'Pegmatitos', cor: 'Rosa' },
    { nome: 'Ametista', uso: 'Transmutação e alívio da ansiedade', origem: 'Geodos vulcânicos', cor: 'Roxo' },
    { nome: 'Citrino', uso: 'Prosperidade e alegria', origem: 'Veios de quartzo', cor: 'Amarelo' },
    { nome: 'Turmalina Negra', uso: 'Proteção contra energias negativas', origem: 'Veios metamórficos', cor: 'Preto' },
    { nome: 'Selenita', uso: 'Conexão espiritual e purificação', origem: 'Depósitos evaporíticos', cor: 'Branco' },
    { nome: 'Quartzo Verde', uso: 'Cura e equilíbrio emocional', origem: 'Veios hidrotermais', cor: 'Verde' },
    { nome: 'Ágata Azul', uso: 'Calma e comunicação', origem: 'Rochas vulcânicas', cor: 'Azul' },
    { nome: 'Olho de Tigre', uso: 'Coragem e força interior', origem: 'Veios de quartzo', cor: 'Laranja' },
    { nome: 'Aventurina Verde', uso: 'Sorte e abundância', origem: 'Veios de quartzo', cor: 'Verde Claro' },
    { nome: 'Pirita', uso: 'Foco e prosperidade', origem: 'Veios minerais', cor: 'Dourado' },
    { nome: 'Obsidiana Negra', uso: 'Proteção psíquica e grounding', origem: 'Vulcões', cor: 'Preto' },
    { nome: 'Cornalina', uso: 'Criatividade e vitalidade', origem: 'Veios de quartzo', cor: 'Vermelho' }
  ];
  
  // Estado para o cristal selecionado
  cristalSelecionado = signal<any>(null);
  
  // Método para selecionar um cristal
  selecionarCristal(cristal: any) {
    this.cristalSelecionado.set(cristal);
  }
  
  // Método para converter nome da cor para hexadecimal
  getCorHex(cor: string): string {
    const cores: { [key: string]: string } = {
      'Rosa': '#FFB6C1',
      'Roxo': '#9370DB',
      'Azul': '#4169E1',
      'Verde': '#32CD32',
      'Amarelo': '#FFD700',
      'Laranja': '#FFA500',
      'Branco': '#F0F8FF',
      'Preto': '#2F4F4F',
      'Verde Claro': '#90EE90',
      'Dourado': '#FFD700',
      'Vermelho': '#DC143C'
    };
    return cores[cor] || '#808080';
  }
}
