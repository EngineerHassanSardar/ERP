import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent implements OnDestroy {
  email = '';
  password = '';
  showPassword = false;
  rememberMe = false;
  isLoading = false;
  errorMessage = '';
  capsLockOn = false;

  touched = { email: false, password: false };

  private readonly emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  private loginSub?: Subscription;

  constructor(private router: Router) {}

  get emailError(): string {
    if (!this.touched.email) return '';
    if (!this.email.trim()) return 'Enter your email address.';
    if (!this.emailRegex.test(this.email.trim())) return 'Enter a valid email address, like you@company.com.';
    return '';
  }

  get passwordError(): string {
    if (!this.touched.password) return '';
    return this.password ? '' : 'Enter your password.';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  checkCapsLock(event: KeyboardEvent): void {
    if (event.getModifierState) {
      this.capsLockOn = event.getModifierState('CapsLock');
    }
  }

  onSubmit(): void {
    if (this.isLoading) return;

    this.errorMessage = '';
    this.touched = { email: true, password: true };

    if (this.emailError || this.passwordError) {
      const firstInvalid = this.emailError ? 'email' : 'password';
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    this.isLoading = true;

    // ✅ Temporary dummy login — backend ready hone tak
    setTimeout(() => {
      this.isLoading = false;

      // ✅ Save login activity (safe handling)
      const emailValue: string = (this.email || '').trim();
      const userNameValue: string = emailValue ? emailValue.split('@')[0] : 'User';

      // ✅ Unique ID generate karo (har user ki apni)
      const uniqueId = 'USR-' + userNameValue.toUpperCase().slice(0, 3) + '-' +
        Math.floor(100 + Math.random() * 900);

      const log = JSON.parse(localStorage.getItem('activityLog') || '[]');
      log.unshift({
        id: Date.now(),
        userName: userNameValue,
        userEmail: emailValue || 'unknown@nexus.com',
        role: 'User',
        action: 'Login',
        time: new Date().toLocaleString(),
        uniqueId: uniqueId,   // ⬅️ IP ki jagah Unique ID
        device: navigator.userAgent.includes('Edg') ? 'Windows / Edge' : 'Windows / Chrome',
        status: 'Success'
      });
      localStorage.setItem('activityLog', JSON.stringify(log));

      const storage = this.rememberMe ? localStorage : sessionStorage;
      storage.setItem('token', 'dummy-token-' + Date.now());
      this.router.navigate(['/dashboard']);
    }, 600);
  }

  ngOnDestroy(): void {
    this.loginSub?.unsubscribe();
  }
}
