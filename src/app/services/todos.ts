import { inject, Injectable } from '@angular/core';
import { Todo } from '../models/todo';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TodosService {
  http = inject(HttpClient);

  getTodos() {
    return this.http.get<Array<Todo>>('https://jsonplaceholder.typicode.com/todos')
  }

  todoItems: Array<Todo> = [
    {
      title: 'groceries',
      id: 1,
      userid:1,
      completed: false
    },
    {
      title: 'bills',
      id: 2,
      userid:1,
      completed: true
    }
]


}
