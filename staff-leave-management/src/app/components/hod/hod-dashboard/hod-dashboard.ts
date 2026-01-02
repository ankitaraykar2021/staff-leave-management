import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-hod-dashboard',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './hod-dashboard.html',
  styleUrl: './hod-dashboard.css',
})
export class HodDashboard {
 totalStaff = JSON.parse(localStorage.getItem('DB')!)
    .users.filter((u: any) => u.role === 'STAFF').length;
}
