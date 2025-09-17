import { Component, inject, OnInit, signal } from '@angular/core';
import { TodosService } from '../../services/todos';
import { Todo } from '../../models/todo';
import { catchError } from 'rxjs';
import { TodoItem } from './todo-item/todo-item';

@Component({
  selector: 'app-todos',
  imports: [TodoItem],
  templateUrl: './todos.html',
  styleUrl: './todos.css'
})
export class Todos implements OnInit {
  todoService = inject(TodosService);
  todoItems = signal<Array<Todo>>([]);

  ngOnInit(): void {
      this.todoService.getTodos()
      .pipe(
        catchError((err) => {
          console.log(err);
          throw err;}
        )
      )
      .subscribe((todo) => this.todoItems.set(todo));
      this.todoItems.set(this.todoService.todoItems);
  }
}
