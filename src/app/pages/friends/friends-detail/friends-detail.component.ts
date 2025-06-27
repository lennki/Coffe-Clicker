import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../../services/user.service';
import { IUser } from '../../../interfaces/user-interface';

@Component({
  selector: 'app-friends-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './friends-detail.component.html',
  styleUrls: ['./friends-detail.component.scss']
})
export class FriendsDetailComponent implements OnInit {
  friend?: IUser;
  loading = true;
  error?: string;

  constructor(
    private route: ActivatedRoute,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    console.log('ID aus Route:', idParam); // Debug-Ausgabe
    if (idParam) {
      this.userService.getUserById(idParam).subscribe({
        next: (friend) => {
          console.log('Geladener Freund:', friend); // Debug-Ausgabe
          this.friend = friend ?? undefined;
          this.loading = false;
        },
        error: (err) => {
          console.error('Fehler beim Laden des Freundes:', err); // Debug-Ausgabe
          this.error = 'Fehler beim Laden des Freundes!';
          this.loading = false;
        }
      });
    } else {
      this.error = 'Keine gültige ID angegeben!';
      this.loading = false;
    }
  }
}