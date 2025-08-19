import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
export interface item {
  element: string;
  check: boolean;
}

@Component({
  selector: 'app-add-in-list',
  imports: [FormsModule],
  templateUrl: './add-in-list.component.html',
  styleUrl: './add-in-list.component.css',
})
export class AddInListComponent {
  value: string = '';
  @Output() receive = new EventEmitter();

  addItem() {
    if (this.value) {
      const newItem: item = { element: this.value, check: false };
      this.receive.emit(newItem);
      this.value = '';
    }
  }
}
