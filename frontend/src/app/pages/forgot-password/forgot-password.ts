import {Component} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [RouterLink, RouterLinkActive, FormsModule],
  selector: 'app-forgot-password',
  styleUrl: './forgot-password.css',
  templateUrl: './forgot-password.html',
})
export class ForgotPassword {
  verificationCode = '';

  sendCode(): void {
    this.verificationCode = '';

    setTimeout(() => {
      this.verificationCode = '1234';
    }, 2000);
  }
}
