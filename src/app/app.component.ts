// src/app/app.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { JokenpoComponent } from './jokenpo/jokenpo.component'; // Verifique o caminho!

@Component({
  selector: 'app-root',
  standalone: true, // Se esta linha estiver aqui, você usa Standalone
  imports: [CommonModule, RouterOutlet, JokenpoComponent], // ADICIONE AQUI
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'jokenpo-game';
}