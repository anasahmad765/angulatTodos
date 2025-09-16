import { Component, signal } from '@angular/core';
import { Greetings } from "../greetings/greetings";
import { RouterOutlet } from '@angular/router';
import { Todos } from "../todos/todos";

@Component({
  selector: 'app-home',
  imports: [RouterOutlet, Todos],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title = signal('Home Works');
}
