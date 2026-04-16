import { Component, signal, computed } from '@angular/core';
import { DUMMY_USERS } from '../../../assets/data/dummy-users';

interface IUser {
  id: string;
  name: string;
  avatar: string;
}

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})


export class User {
  selectedUser = signal(DUMMY_USERS[randomIndex]);
  imagePath = computed(() => 'assets/users/' + this.selectedUser().avatar);

  onSelectUser(userId: string) {
    console.log(`user with id: ${userId} => is active`);
    let randomIndexNew;
    do {
      randomIndexNew = Math.floor(Math.random() * DUMMY_USERS.length);
      this.selectedUser.set(DUMMY_USERS[randomIndexNew]);
    } while (randomIndex === randomIndexNew);
  }

}
