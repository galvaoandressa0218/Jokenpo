import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Enum para as escolhas do jogo
export enum Escolha {
  Pedra = 'pedra',
  Papel = 'papel',
  Tesoura = 'tesoura'
}

@Component({
  selector: 'app-jokenpo',
  standalone: true,
  imports: [CommonModule], // Necessário para usar *ngIf e *ngFor no template
  templateUrl: './jokenpo.component.html',
  styleUrls: ['./jokenpo.component.css']
})
export class JokenpoComponent {
  // Variáveis de Estado (State)

  /** Placar */
  public vitoriasUsuario: number = 0;
  public vitoriasComputador: number = 0;
  private totalRodadas: number = 0;

  /** Exposição do Enum para uso no HTML */
  public Escolha = Escolha;

  /** Escolhas da Rodada */
  public escolhaUsuario: Escolha | null = null;
  public escolhaComputador: Escolha | null = null;

  /** Resultado da Rodada */
  public resultado: string = 'Faça sua jogada!';

  /** Calcula o número de empates (Draws) */
  public get empates(): number {
    return this.totalRodadas - this.vitoriasUsuario - this.vitoriasComputador;
  }

  // --- Lógica do Computador ---

  /** Retorna uma Escolha aleatória para o computador. */
  private getEscolhaComputador(): Escolha {
    const escolhas: Escolha[] = [Escolha.Pedra, Escolha.Papel, Escolha.Tesoura];
    const indiceAleatorio = Math.floor(Math.random() * escolhas.length);
    return escolhas[indiceAleatorio];
  }

  // --- Lógica Principal do Jogo ---

  /**
   * Função chamada quando o usuário faz uma jogada.
   * @param escolha A escolha do usuário (Pedra, Papel ou Tesoura).
   */
  public jogar(escolha: Escolha): void {
    this.totalRodadas++;
    
    // 1. Armazena as escolhas
    this.escolhaUsuario = escolha;
    this.escolhaComputador = this.getEscolhaComputador();

    // 2. Compara e atualiza o estado
    this.compararEscolhas(this.escolhaUsuario, this.escolhaComputador);
  }

  /**
   * Compara as escolhas e atualiza o resultado e o placar.
   */
  private compararEscolhas(usuario: Escolha, computador: Escolha): void {
    // Caso de Empate
    if (usuario === computador) {
      this.resultado = 'Empate!';
      return;
    }

    // Casos de Vitória do Usuário
    if (
      (usuario === Escolha.Pedra && computador === Escolha.Tesoura) ||
      (usuario === Escolha.Papel && computador === Escolha.Pedra) ||
      (usuario === Escolha.Tesoura && computador === Escolha.Papel)
    ) {
      this.vitoriasUsuario++;
      this.resultado = 'Você Venceu!';
    }
    // Caso de Derrota do Usuário (Vitória do Computador)
    else {
      this.vitoriasComputador++;
      this.resultado = 'Você Perdeu!';
    }
  }
  
  /** Reseta a pontuação e o estado da rodada. */
  public resetarPlacar(): void {
    this.vitoriasUsuario = 0;
    this.vitoriasComputador = 0;
    this.totalRodadas = 0;
    this.escolhaUsuario = null;
    this.escolhaComputador = null;
    this.resultado = 'Placar resetado! Faça sua jogada!';
  }
}