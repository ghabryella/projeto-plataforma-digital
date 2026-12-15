import {Component} from '@angular/core';
import {RouterLinkActive} from '@angular/router';
import {RouterLink} from '@angular/router';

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
}
