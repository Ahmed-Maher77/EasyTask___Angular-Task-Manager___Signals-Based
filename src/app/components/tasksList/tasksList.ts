import { Component } from '@angular/core';
import { Task } from '../task/task';

@Component({
  selector: 'app-tasks-list',
  imports: [Task],
  templateUrl: './tasksList.html',
  styleUrl: './tasksList.css',
})
export class TasksList {}
