import {Component, ChangeDetectorRef} from '@angular/core';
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

  constructor(private changeDetector: ChangeDetectorRef) {}

  sendCode(): void {
    this.verificationCode = '';

    setTimeout(() => {
      this.verificationCode = '1234';
      this.changeDetector.detectChanges();
    }, 2000);
  }
}
