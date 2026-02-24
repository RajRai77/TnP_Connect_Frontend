import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html', 
  styleUrl: './login.component.css'     
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  
  loginForm: FormGroup = this.fb.group({
    email: ['student@college.edu', [Validators.required, Validators.email]],
    password: ['password123', [Validators.required, Validators.minLength(6)]]
  });

  isLoading = signal(false);
  errorMessage = signal('');

  async onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');
      try {
        const { email, password } = this.loginForm.value;
        const response = await this.authService.login(email, password);
        alert(`Success! Welcome ${response.name}`);
      } catch (error: any) {
        this.errorMessage.set(error.message);
      } finally {
        this.isLoading.set(false);
      }
    }
  }
}