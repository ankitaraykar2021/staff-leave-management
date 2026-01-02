import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from "./components/auth/login/login";
import { MOCK_DB } from './mock-db';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
  styleUrl: './app.css'
})
export class App {
   protected readonly title = signal('staff-leave-management');

  constructor() {
    if (!localStorage.getItem('DB')) {
      localStorage.setItem('DB', JSON.stringify(MOCK_DB));
    }
  }
}
