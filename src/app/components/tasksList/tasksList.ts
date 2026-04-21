import { Component, computed, input, output, signal, effect, untracked } from '@angular/core';
import DUMMY_TASKS from '../../../assets/data/dummy-tasks';
import { TasksContainer } from './tasks-container/tasks-container';
import { type ITask } from '../task/task.model';
import { TasksService } from './tasks.service';

@Component({
  selector: 'app-tasks-list',
  imports: [TasksContainer],
  templateUrl: './tasksList.html',
  styleUrl: './tasksList.css',
})
export class TasksList {
  activeUser = input<any>();
  currentAddedTask = input.required<ITask | null>();
  clickAddTask = output();
  currentAddedTaskChange = output<ITask | null>();

  activeUserTasks = computed(() => this.tasksService.getActiveUserTasks(this.activeUser()?.id));
  ongoingTasks = computed(() => this.activeUserTasks().filter((t) => !t.completed).sort((a, b) => a.id.localeCompare(b.id)));
  completedTasks = computed(() => this.activeUserTasks().filter((t) => t.completed).sort((a, b) => a.id.localeCompare(b.id)));

  showAddTaskForm() {
    this.clickAddTask.emit();
  }

  constructor(private tasksService: TasksService) {
    effect(() => {
      const task = this.currentAddedTask();
      if (!task) return;
      untracked(() => {
      // runs outside reactivity — won't trigger the effect again
      this.tasksService.addTask(task);
    });
    this.currentAddedTaskChange.emit(null);
    });
  }
}
