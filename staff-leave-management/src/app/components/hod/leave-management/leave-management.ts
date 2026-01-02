import { Component } from '@angular/core';
import { Auth } from '../../../auth';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { LeaveStatusColor } from '../../../directive/leave-status-color';

@Component({
  standalone:true,
  selector: 'app-leave-management',
  imports: [CommonModule,ReactiveFormsModule,RouterModule,LeaveStatusColor],
  templateUrl: './leave-management.html',
  styleUrl: './leave-management.css',
})
export class LeaveManagement {
 leaves: any[] = [];

  constructor(private auth: Auth) {
    this.loadLeaves();
  }

  loadLeaves() {
  const db = JSON.parse(localStorage.getItem('DB')!);
  console.log('AUTH USER:', this.auth.user);
  const hodDeptId = this.auth.user.departmentId;

  this.leaves = db.leaves
    .map((leave: any) => {
      const staff = db.users.find((u: any) => u.id === leave.staffId);
      return {
        ...leave,
        staffName: staff?.name || 'Unknown'
      };
    })
    .filter((leave: any) => {
      const staff = db.users.find((u: any) => u.id === leave.staffId);
      return staff?.departmentId === hodDeptId;
    });
}


  approveLeave(leave: any) {
    this.updateStatus(leave.id, 'APPROVED');
  }

  rejectLeave(leave: any) {
    this.updateStatus(leave.id, 'REJECTED');
  }

  updateStatus(id: number, status: string) {
    const db = JSON.parse(localStorage.getItem('DB')!);
    const leave = db.leaves.find((l: any) => l.id === id);

    leave.status = status;
    localStorage.setItem('DB', JSON.stringify(db));
    this.loadLeaves();
  }
}
