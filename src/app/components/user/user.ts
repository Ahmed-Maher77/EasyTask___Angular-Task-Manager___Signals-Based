import { Component, computed, effect, input, output, Output, EventEmitter } from '@angular/core';
import { type IUser } from './user.model';
import { Card } from "../../shared/card/card";


@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})


export class User {
  userData = input.required<IUser>();
  idx = input<number>();
  isActive = input<boolean>();
  imagePath = computed(() => `assets/users/${this.userData()?.avatar}`);

  select = output<string>();
  // OR:  @Output() select = new EventEmitter<string>();
  // OR:  onSelectUser = input<(i: number) => void>();

  onSelect() {
    // this.onSelectUser()?.(this.idx()!);
    this.select.emit(this.userData().id);
  }
}
