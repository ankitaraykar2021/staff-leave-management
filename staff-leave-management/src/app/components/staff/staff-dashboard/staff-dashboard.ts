import { Component } from '@angular/core';
import { Auth } from '../../../auth';
import { CommonModule } from '@angular/common';
import { Leave } from '../../../model/leave';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-staff-dashboard',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './staff-dashboard.html',
  styleUrl: './staff-dashboard.css',
})
export class StaffDashboard {
  total = 0;
  approved = 0;
  rejected = 0;

  constructor(private auth: Auth) {
    const db = JSON.parse(localStorage.getItem('DB') || '{}');

    const myLeaves: Leave[] = (db.leaves || []).filter(
      (l: Leave) => l.staffId === this.auth.user.id
    );

    this.total = myLeaves.length;
    this.approved = myLeaves.filter(
      (l: Leave) => l.status === 'APPROVED'
    ).length;

    this.rejected = myLeaves.filter(
      (l: Leave) => l.status === 'REJECTED'
    ).length;
  }
}
