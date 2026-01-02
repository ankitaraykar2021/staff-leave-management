import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-staff-management',
  imports: [CommonModule],
  templateUrl: './staff-management.html',
  styleUrl: './staff-management.css',
})
export class StaffManagement {
  selectedLeave: any = null;
  selectedStaff: any = null;

 staffList = JSON.parse(localStorage.getItem('DB')!)
    .users.filter((u: any) => u.role === 'STAFF');

  delete(id: number) {
    let db = JSON.parse(localStorage.getItem('DB')!);
    db.users = db.users.filter((u: any) => u.id !== id);
    localStorage.setItem('DB', JSON.stringify(db));
    this.staffList = db.users.filter((u: any) => u.role === 'STAFF');
  }
  viewLeave(leave: any) {
  this.selectedLeave = leave;
}

viewStaff(staff: any) {
  alert(`Staff Details
      Name: ${staff.name}
      Username: ${staff.username}
      Email: ${staff.email}
      Role: ${staff.role}
      Department ID: ${staff.departmentId}`);
}
}
