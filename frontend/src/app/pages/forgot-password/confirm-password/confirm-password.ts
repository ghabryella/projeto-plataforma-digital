import {Component} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-confirm-password',
  styleUrl: './confirm-password.css',
  templateUrl: './confirm-password.html',
})
export class ConfirmPassword {
  showPassword = false;
  showConfirmPassword = false;

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
