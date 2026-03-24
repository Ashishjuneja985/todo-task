import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from '../module';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiCallService {
  api: string = 'https://jsonplaceholder.typicode.com/todos';
  constructor(private http: HttpClient) {}
  getData(): Observable<Task[]> {
    return this.http.get<Task[]>(this.api).pipe(
      catchError((err) => {
        console.error('API Error', err);
        return throwError(() => new Error('Failed to load tasks'));
      }),
    );
  }
}
