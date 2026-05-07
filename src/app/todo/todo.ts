import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Todo } from '../models/todo.model';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.scss'],
})
export class TodoComponent implements OnInit {
  todos: Todo[] = [];
  newTodo = '';

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.todos = this.todoService.getTodos();
  }

  add(): void {
    if (!this.newTodo.trim()) return;

    this.todos = this.todoService.addTodo(this.todos, this.newTodo);
    this.newTodo = '';
    this.todoService.saveTodos(this.todos);
  }

  toggle(todo: Todo): void {
    this.todos = this.todoService.toggleTodo(this.todos, todo);
    this.todoService.saveTodos(this.todos);
  }

  remove(id: number): void {
    this.todos = this.todoService.removeTodo(this.todos, id);
    this.todoService.saveTodos(this.todos);
  }
}
