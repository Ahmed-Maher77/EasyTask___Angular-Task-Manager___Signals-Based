
import { effect, Injectable, signal } from '@angular/core';
import { ITask } from '../task/task.model';
import DUMMY_TASKS from '../../../assets/data/dummy-tasks';

const STORAGE_KEY = 'easytask-tasks';

@Injectable({ providedIn: 'root' })
export class TasksService {
  private tasks = signal<ITask[]>(this.loadTasks());

  constructor() {
    // auto-sync with localStorage
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks()));
    });
  }

  private loadTasks(): ITask[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : this.getDefaultTasks();
    } catch {
      return this.getDefaultTasks();
    }
  }

  private getDefaultTasks(): ITask[] {
    return DUMMY_TASKS;
  }

  getActiveUserTasks(userId: string) {
    return this.tasks().filter((t) => t.userId === userId);
  }

  addTask(task: ITask) {
    this.tasks.update((tasks) => [task, ...tasks]);
  }

  onCompleteTask(taskId: string) {
    this.tasks.update((tasks) =>
      tasks.map((t) =>
        t.id === taskId
          ? { ...t, completed: !t.completed } // immutable
          : t,
      ),
    );
  }
}
