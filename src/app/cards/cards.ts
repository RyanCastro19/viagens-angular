import { Component } from '@angular/core';

@Component({
  selector: 'app-cards',
  imports: [],
  templateUrl: './cards.html',
  styleUrl: './cards.css',
})
export class Cards {
  
  // 1. O título que estava faltando!
  tituloPrincipal = 'Why choose Tourz';

  // 2. A lista de bagagens  no lugar certo
  diferenciais = [
    {
      icone: '/cards/ticket.svg fill.png', 
      titulo: 'Ultimate flexibility',
      descricao: "You're in control, with free cancellation..."
    },
    {
      icone: '/cards/hot-air-balloon.svg fill.png',
      titulo: 'Memorable experiences',
      descricao: 'Browse and book tours and activities...'
    },
    {
      icone: '/cards/diamond.svg fill.png',
      titulo: 'Quality at our core',
      descricao: 'High-quality standards. Millions of reviews...'
    },
    {
      icone: '/cards/medal.svg fill.png',
      titulo: 'Award-winning support',
      descricao: 'New price? New plan? No problem...'
    }
  ];

}