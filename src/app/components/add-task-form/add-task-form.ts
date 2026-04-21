import { Component, input, output, signal } from '@angular/core';
import { type ITask } from '../task/task.model';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasksList/tasks.service';

@Component({
  selector: 'app-add-task-form',
  imports: [FormsModule],
  templateUrl: './add-task-form.html',
  styleUrl: './add-task-form.css',
})

export class AddTaskForm {
  close = output<void>();
  activeUserId = input.required<string>();


  // Form fields
  formTitle = signal<string>('');
  formSummary = signal<string>('');
  formDueDate = signal<string>('');

  // Minimum date for due date input (today)
  minDate: string = new Date().toISOString().split('T')[0];

  constructor(private tasksService: TasksService) {}

  addTask() {
    const taskObj = {
      id: Date.now() + '-' + Math.random().toString(),
      userId: this.activeUserId(),
      title: this.formTitle(),
      summary: this.formSummary(),
      dueDate: this.formDueDate(),
      completed: false,
    };
    // reset the form fields
    this.formTitle.set('');
    this.formSummary.set('');
    this.formDueDate.set('');

    this.onClose();

    this.tasksService.addTask(taskObj);
  }

  onClose() {
    this.close.emit();
  }
}
