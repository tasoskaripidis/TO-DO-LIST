import { Component } from '@angular/core';
import { AddInListComponent } from '../add-in-list/add-in-list.component';
import { item } from '../add-in-list/add-in-list.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [AddInListComponent, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  theList: item[] = [];
  filterList: item[] = [];
  Message: boolean = false;
  noMessage: boolean = false;
  checkedValue: boolean = false;
  filterValue: string = '';
  defaultList: boolean = true;
  editValue: string = '';
  edit: boolean = false;
  editIndex: number | null = null;

  // taking value from child component with output
  receiveValue(value: item) {
    if (value) {
      this.theList.push(value);
      this.Message = true;
      setTimeout(() => {
        this.Message = false;
      }, 1000);
    }
  }

  // clear all the list
  clearBtn() {
    this.theList = [];
    this.filterList = [];
  }

  // edit bnt
  editBtn(index: number) {
    this.edit = !this.edit;

    this.editIndex = index;
  }

  // remove item ftom the list

  removeBtn(index: number) {
    this.noMessage = true;
    this.theList.splice(index, 1);
    console.log(this.noMessage);

    setTimeout(() => {
      this.noMessage = false;
    }, 1000);
  }
  removeBtn2(index: number) {
    this.noMessage = true;
    this.filterList.splice(index, 1);
    console.log(this.noMessage);

    setTimeout(() => {
      this.noMessage = false;
    }, 1000);
  }

  // tagButtons

  allTasks() {
    this.theList;
    this.defaultList = true;
  }

  todo() {
    this.defaultList = false;
    this.filterList = [
      ...this.theList.filter((item) => {
        return item.check === false;
      }),
    ];
  }

  complete() {
    this.defaultList = false;
    this.filterList = this.theList.filter((item) => item.check);
  }
}
