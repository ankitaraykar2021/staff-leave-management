import { Component } from '@angular/core';
import { Validators, FormBuilder, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Auth } from '../../../auth';
import { CommonModule } from '@angular/common';
import { LeaveStatusColor } from '../../../directive/leave-status-color';

@Component({
  selector: 'app-staff-leave-management',
  imports: [CommonModule,ReactiveFormsModule,LeaveStatusColor,FormsModule],
  templateUrl: './staff-leave-management.html',
  styleUrl: './staff-leave-management.css',
})
export class StaffLeaveManagement {
 leaves: any[] = [];
  showForm = false;
   selectedStatus = '';
   allLeaves: any[] = [];
 leaveForm:any;
 sortOrder: 'newest' | 'oldest' = 'newest';
  constructor(private auth: Auth, private fb: FormBuilder) {
    this.loadLeaves();
 
 
  this.leaveForm = this.fb.group({
    fromDate: ['', Validators.required],
    toDate: ['', Validators.required],
    reason: ['', Validators.required]
  });
 }
 loadLeaves() {
  const db = JSON.parse(localStorage.getItem('DB') || '{}');

  this.allLeaves = (db.leaves || []).filter(
    (l: any) => l.staffId === this.auth.user.id
  );

  this.applyFilters();
}


 applyLeave() {
  const db = JSON.parse(localStorage.getItem('DB')!);

  db.leaves.push({
    id: Date.now(),          
    staffId: this.auth.user.id,
    status: 'PENDING',
    ...this.leaveForm.value
  });

  localStorage.setItem('DB', JSON.stringify(db));
}

  viewLeave(leave: any) {
    alert(
      `From: ${leave.fromDate}\nTo: ${leave.toDate}\nReason: ${leave.reason}\nStatus: ${leave.status}`
    );
  }

  filterLeaves() {
    if (!this.selectedStatus) {
      this.leaves = [...this.allLeaves];
      return;
    }

    this.leaves = this.allLeaves.filter(
      l => l.status === this.selectedStatus
    );
  }
  toggleSort() {
  this.sortOrder = this.sortOrder === 'newest' ? 'oldest' : 'newest';
  this.applyFilters();
}
applyFilters() {
  let data = [...this.allLeaves];

  if (this.selectedStatus) {
    data = data.filter(l => l.status === this.selectedStatus);
  }

  data.sort((a, b) => {
    const d1 = new Date(a.fromDate).getTime();
    const d2 = new Date(b.fromDate).getTime();
    return this.sortOrder === 'newest' ? d2 - d1 : d1 - d2;
  });

  this.leaves = data;
}

}
