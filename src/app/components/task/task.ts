import { Component, input, output } from '@angular/core';
import { type ITask } from './task.model';
import { Card } from "../../shared/card/card";
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasksList/tasks.service';


@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})

export class Task {
  taskData = input.required<ITask>();

  constructor(private tasksService: TasksService) {}

  onComplete(taskId: string) {
    this.tasksService.onCompleteTask(taskId);
  }
}
