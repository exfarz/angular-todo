import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private storageKey = 'todos';

  getTodos(): Todo[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  saveTodos(todos: Todo[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(todos));
  }

  addTodo(todos: Todo[], title: string): Todo[] {
    const newTodo: Todo = {
      id: Date.now(),
      title: title.trim(),
      completed: false
    };

    return [...todos, newTodo];
  }

  removeTodo(todos: Todo[], id: number): Todo[] {
    return todos.filter(t => t.id !== id);
  }

  toggleTodo(todos: Todo[], todo: Todo): Todo[] {
    return todos.map(t =>
      t.id === todo.id ? { ...t, completed: !t.completed } : t
    );
  }
}
