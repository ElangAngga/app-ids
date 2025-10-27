import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { IdssPost } from './idss-post';

@Injectable({
  providedIn: 'root'
})
export class IdssPostService {

  private apiUrl = "http://localhost:3000";

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }

  constructor(private httpClient: HttpClient) { }

  getAll(): Observable<IdssPost[]> {
    return this.httpClient.get<IdssPost[]>(this.apiUrl + '/posts').pipe(
      catchError(err => this.errorHandler(err))
    );
  }

  create(idssPost: IdssPost): Observable<IdssPost> {
    return this.httpClient.post<IdssPost>(this.apiUrl + '/posts/create', JSON.stringify(idssPost), this.httpOptions)
      .pipe(
        catchError(err => this.errorHandler(err))
      );
  }

  find(id: number): Observable<IdssPost> {
    return this.httpClient.get<IdssPost>(this.apiUrl + '/posts/' + id)
      .pipe(
        catchError(err => this.errorHandler(err))
      );
  }

  update(id: number, idssPost: IdssPost): Observable<IdssPost> {
    return this.httpClient.put<IdssPost>(this.apiUrl + '/posts/' + id, JSON.stringify(idssPost), this.httpOptions)
      .pipe(
        catchError(err => this.errorHandler(err))
      );
  }

  delete(id: number): Observable<{ message: string }> {
    return this.httpClient.delete<{ message: string }>(this.apiUrl + '/posts/' + id, this.httpOptions)
      .pipe(
        catchError(err => this.errorHandler(err))
      );
  }

  errorHandler(error: any) {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      errorMessage = error.error.message;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.log(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
