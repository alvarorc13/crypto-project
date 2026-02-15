import { Component, inject, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ɵInternalFormsSharedModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth-service';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';

@Component({
  selector: 'app-login',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule, SwalComponent],
  templateUrl: './login.html',
})
export class Login {
  private fb: FormBuilder = inject(FormBuilder);
  private router: Router = inject(Router);
  private authService = inject(AuthService);

  @ViewChild('swalSuccess') swalSuccess!: SwalComponent;
  @ViewChild('swalError') swalError!: SwalComponent;

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  login() {
    if (!this.loginForm.valid) {
      this.swalError.fire();
    }

    this.authService.login(this.loginForm.value.email, this.loginForm.value.password).subscribe({
      next: (response) => {
        this.swalSuccess.fire();
        this.router.navigate(['/home']);
      },
      error: (error) => this.swalError.fire(),
    });
  }
}
