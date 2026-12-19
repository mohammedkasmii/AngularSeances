import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NomInput } from '../nom-input/nom-input';

@Component({
  selector: 'app-formulaire',
  imports: [FormsModule, NomInput],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire {
  nom = signal('');
  email = signal('');
}
