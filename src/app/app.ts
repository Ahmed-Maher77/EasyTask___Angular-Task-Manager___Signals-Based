import { Component, computed, signal } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { User } from './components/user/user';
import { TasksList } from './components/tasksList/tasksList';
import { DUMMY_USERS } from '../assets/data/dummy-users';
import { AddTaskForm } from './components/add-task-form/add-task-form';
import { type ITask } from './components/task/task.model';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, User, TasksList, AddTaskForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  users = signal(DUMMY_USERS);
  activeUserId = signal<string>('');
  showAddTaskForm = signal(false);
  currentAddedTask = signal<ITask | null>(null);

  activeUser = computed(() => this.users().find((user) => user.id === this.activeUserId()));

  onSelectUser(selectedId: string) {
    this.activeUserId.set(selectedId);
  }

  changeAddTaskFormVisibility() {
    this.showAddTaskForm.set(!this.showAddTaskForm());
  }
}
