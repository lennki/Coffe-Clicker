import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  firstName: string = 'Ella';
  lastName: string = 'Bella';
  email: string = 'test@mail.de';
  birthdate: Date = new Date(2005, 0, 5);
  bio: string = 'nachts ist kälter als draußen';
}
