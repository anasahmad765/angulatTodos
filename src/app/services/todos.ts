import { Injectable } from '@angular/core';
import { Todo } from '../models/todo';

@Injectable({
  providedIn: 'root'
})
export class TodosService {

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
