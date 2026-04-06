import { Component } from '@angular/core';

@Component({
  selector: 'app-locais',
  imports: [],
  templateUrl: './locais.html',
  styleUrl: './locais.css',
})
export class Locais {
  diferenciais = [
    {
      // Olha como ficou mais limpo! Direto para o /icones/
      icone: '/locais/f1', 
      titulo: 'França',
      descricao: "100"
    },
    {
      icone: '/locais/f2',
      titulo: 'aCRE',
      descricao: '90'
    },
    {
      icone: '/locais/f3',
      titulo: 'Coreia',
      descricao: '1'
    }
   
  ];
}
