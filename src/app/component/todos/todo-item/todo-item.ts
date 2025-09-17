import { Component, input } from '@angular/core';
import { Todo } from '../../../models/todo';
import { HighlightedCompletedTodo } from "../../../directives/highlighted-completed-todo";

@Component({
  selector: 'app-todo-item',
  imports: [HighlightedCompletedTodo],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css'
})
export class TodoItem {
  todo = input.required<Todo>();
}
