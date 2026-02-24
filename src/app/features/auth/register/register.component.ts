import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  
  registerForm: FormGroup = this.fb.group({
    tnprollNo: ['', Validators.required],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    passwordHash: ['', [Validators.required, Validators.minLength(6)]],
    branch: ['CSE', Validators.required],
    year: [4, Validators.required],
    cgpa: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
    skills: ['', Validators.required],
    profilePicUrl: ['']
  });

  isLoading = signal(false);

  async onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading.set(true);
      try {
        await this.authService.register(this.registerForm.value);
        alert('Registered Successfully! Please log in.');
        this.router.navigate(['/login']);
      } catch (error) {
        alert('Registration failed. Please try again.');
      } finally {
        this.isLoading.set(false);
      }
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}