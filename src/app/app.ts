import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Tasks } from './tasks/tasks';
import { Catalogue } from './catalogue/catalogue';
import { Formulaire } from './formulaire/formulaire';

@Component({
  imports: [RouterOutlet, Header, Tasks, Catalogue, Formulaire],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('tp-seance-angular');
}
