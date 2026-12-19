import {Component} from '@angular/core';
import {RouterLinkActive} from '@angular/router';
import {RouterLink} from '@angular/router';
import {AuthService} from '../../services/auth.service';

@Component({
  imports: [
    RouterLinkActive,
    RouterLink
  ],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  constructor(public authService: AuthService) {}
}
