import { Component, inject, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-task-module',
  standalone: true,
  template: `
    <div class="card" style="width: 18rem;">
      <div class="card-body">
        <p class="card-text">
          {{ title }}
        </p>
        <a href="#" class="btn btn-primary">{{
          status ? 'Completed ' : 'Pending'
        }}</a>
      </div>
    </div>
  `,
})
export class TaskModuleComponent implements OnInit {
  @Input() title: string | undefined;
  @Input() status: boolean | undefined;
  ngOnInit(): void {
    // this.getDataFromList();
  }
}
