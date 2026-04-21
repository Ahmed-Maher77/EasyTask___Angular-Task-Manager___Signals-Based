import { Component, input, output } from '@angular/core';
import { Task } from '../../task/task';
import { type ITask } from '../../task/task.model';

@Component({
  selector: 'app-tasks-container',
  imports: [Task],
  templateUrl: './tasks-container.html',
  styleUrl: './tasks-container.css',
})
export class TasksContainer {
  ongoingTasks = input.required<ITask[]>(); 
  completedTasks = input.required<ITask[]>();
  completeChange = output<string>();


  onComplete(taskId: string) {
    this.completeChange.emit(taskId);
  }
}
