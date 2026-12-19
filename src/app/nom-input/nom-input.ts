import { Component, model } from '@angular/core';

@Component({
  selector: 'app-nom-input',
  imports: [],
  templateUrl: './nom-input.html',
  styleUrl: './nom-input.css',
})
export class NomInput {
  // model() = input + output : le parent peut utiliser [(nom)]
  nom = model('');

  changer(event: Event) {
    this.nom.set((event.target as HTMLInputElement).value);
  }
}
