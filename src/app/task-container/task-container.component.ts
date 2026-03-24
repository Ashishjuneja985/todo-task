import { Component, inject, OnInit } from '@angular/core';
import { ApiCallService } from '../../services/api-call.service';
import { Task } from '../../module';
import { TaskModuleComponent } from '../task-module/task-module.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BehaviorSubject, combineLatest, Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-task-container',
  standalone: true,
  imports: [TaskModuleComponent, CommonModule, FormsModule],
  templateUrl: './task-container.component.html',
  styleUrl: './task-container.component.css',
})
export class TaskContainerComponent implements OnInit {
  private srv = inject(ApiCallService);
  originalData: Task[] = [];
  listdata: Task[] = [];
  search$ = new Subject<string>();
  filter$ = new BehaviorSubject<string>('');

  selectedStatus: string = '';

  constructor() {
    combineLatest([
      this.search$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        startWith(''),
      ),
      this.filter$,
    ]).subscribe(([searchText, status]) => {
      let data = [...this.originalData];
      if (searchText) {
        data = data.filter((task) =>
          task.title.toLowerCase().includes(searchText.toLowerCase()),
        );
      }
      if (status === '1') {
        data = data.filter((task) => task.completed === true);
      }

      if (status === '2') {
        data = data.filter((task) => task.completed === false);
      }
      this.listdata = data;
    });
  }

  ngOnInit(): void {
    this.getDataFromList();
  }

  getDataFromList() {
    this.srv.getData().subscribe((data: Task[]) => {
      this.originalData = data;
      this.listdata = data;
    });
  }

  filter(event: any) {
    this.filter$.next(event.target.value);
  }
}
