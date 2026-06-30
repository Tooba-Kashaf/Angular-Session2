import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem {
  @Input() task!: Task;
  @Output() toggleComplete = new EventEmitter<Task>();

  onToggleComplete() {
    this.toggleComplete.emit(this.task);
  }
}
