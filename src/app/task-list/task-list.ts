import { Component } from '@angular/core';
import { Task } from '../task.model';
import {TaskItem} from "../task-item/task-item";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  imports: [TaskItem,FormsModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  tasks: Task[] = [
    { id: 1, title: 'API Creation', completed: false, priority: 'low' },
    { id: 2, title: 'Executing Task 2', completed: true, priority: 'medium' },
    { id: 3, title: 'Understanding from the Session', completed: false, priority: 'high' },
  ];

   newTaskTitle = '';

  onToggleComplete(task: Task) {
    task.completed = !task.completed;
  }

  addTask() {
    const title = this.newTaskTitle.trim();
    if (!title) {
      return;
    }

    const newId = this.tasks.length
      ? Math.max(...this.tasks.map((t) => t.id)) + 1
      : 1;

    this.tasks.push({
      id: newId,
      title: title,
      completed: false,
      priority: 'low',
    });

    this.newTaskTitle = '';
  }
}
