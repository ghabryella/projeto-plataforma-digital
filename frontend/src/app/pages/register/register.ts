import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component(
  {
    selector: 'app-register',
    imports: [RouterLink, RouterLinkActive],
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
