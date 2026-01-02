import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class Auth {

   login(credentials: { username: string; password: string }): Observable<any> {
    const db = JSON.parse(localStorage.getItem('DB') || '{}');

    const user = db.users?.find(
      (u: any) =>
        u.username === credentials.username &&
        u.password === credentials.password
    );

    if (!user) {
      return throwError(() => ({
        message: 'Invalid username or password'
      }));
    }

    const { password, ...safeUser } = user;
    localStorage.setItem('currentUser', JSON.stringify(safeUser));

    return of(safeUser);
  }

  get user() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  isLoggedIn(): boolean {
    return !!this.user;
  }

  isHod(): boolean {
    return this.user?.role === 'HOD';
  }

  isStaff(): boolean {
    return this.user?.role === 'STAFF';
  }

  logout() {
    localStorage.removeItem('currentUser');
  }
}
