import { Component } from '@angular/core';
import { Auth } from '../../../auth';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, RouterOutlet } from '@angular/router';

@Component({
  standalone:true,
  selector: 'app-sidebar',
  imports: [CommonModule,ReactiveFormsModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
 constructor(public auth: Auth) {}

  logout() {
    this.auth.logout();
    location.href = '/';
  }
}
