import {Component} from '@angular/core';

@Component(
  {
    selector: 'app-register',
    imports: [],
    templateUrl: './register.html',
    styleUrl: './register.css',
  }
)

export class Register {
  showPassword = false;
  showConfirmPassword = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
