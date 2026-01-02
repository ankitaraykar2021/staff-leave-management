import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  standalone:true,
  selector: 'app-register',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

 registerForm: any;
  constructor(private fb: FormBuilder,
    private router:Router){
      
    this.registerForm = this.fb.group({
    role: ['STAFF', Validators.required], 
    name: ['', Validators.required],
    username: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    contactNumber: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
    departmentId: ['', Validators.required],
    password: ['', Validators.required],
    profileImage: ['']
    })}

  departments = [
    { id: 1, name: 'Computer Science' },
    { id: 2, name: 'Information Technology' }
  ];


   register() {
    if (this.registerForm.invalid) return;

    let db = JSON.parse(localStorage.getItem('DB') || '{}');

     if (!db.users) {
      db = {
        departments: [
          { id: 1, name: 'Computer Science' },
          { id: 2, name: 'Information Technology' }
        ],
        users: [],
        leaves: []
      };
    }
    const newUser = {
      id: Date.now(),
      ...this.registerForm.value
    };

    db.users.push(newUser);
    localStorage.setItem('DB', JSON.stringify(db));

    alert('Registration Successful!');
    this.router.navigate(['/']);
  }
}
