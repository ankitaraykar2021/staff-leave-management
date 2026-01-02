import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { Auth } from '../../../auth';
import { CommonModule } from '@angular/common';

@Component({
  standalone:true,
  selector: 'app-login',
  imports: [CommonModule,ReactiveFormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  errorMessage = '';
  loginForm:any;
  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {  
  this.loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });
  }


  login() {
    if (this.loginForm.invalid) return;

    this.auth.login(this.loginForm.value).subscribe({
      next: (user: any) => {
        user.role === 'HOD' ? this.router.navigate(['/hod']) : this.router.navigate(['/staff']);
      },
      error: err => {
        this.errorMessage = err.message || 'Login Failed';
      }
    });
  }
}
