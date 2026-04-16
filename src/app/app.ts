import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { User } from './components/user/user';
import { TasksList } from './components/tasksList/tasksList';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, User, TasksList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
