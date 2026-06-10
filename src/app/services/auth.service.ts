import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'https://dummyjson.com/auth/login';

  private currentUserSubject =
    new BehaviorSubject<any>(null);

  currentUser$ =
    this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      {
        username,
        password
      }
    ).pipe(
      tap(user => {
        this.currentUserSubject.next(user);
      })
    );
  }

  logout() {
    this.currentUserSubject.next(null);
  }

  isLoggedIn(): boolean {
    return this.currentUserSubject.value !== null;
  }
}

// behaviorSubject -Holds the current user state and allows components to subscribe to changes.
// observable - Anyone can watch updates. 
//pipe - to process API responses before they are sent to components.
//tap - to perform side effects (like updating the current user state) without altering the response data.