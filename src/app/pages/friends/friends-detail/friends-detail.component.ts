import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IUser, DataService } from '../../../services/data.service';

@Component({
  selector: 'app-friends-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './friends-detail.component.html',
  styleUrls: ['./friends-detail.component.scss']
})
export class FriendsDetailComponent {
  user: IUser = { id: 0, first_name: '', last_name: '', email: '' };
  isEdit = false;

  constructor(
    private dataService: DataService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.dataService.getUserById(+id).subscribe({
        next: (user) => this.user = user,
        error: () => this.user = { id: 0, first_name: '', last_name: '', email: '' } // fallback to empty form
      });
    }
  }

  onSubmit() {
    if (this.isEdit) {
      this.dataService.patchUser(this.user).subscribe({
        next: () => this.router.navigate(['/friends']),
        error: (err) => alert('Error updating user: ' + err.message)
      });
    } else {
      this.dataService.postUser(this.user).subscribe({
        next: () => this.router.navigate(['/friends']),
        error: (err) => alert('Error creating user: ' + err.message)
      });
    }
  }

  onCancel() {
    this.router.navigate(['/friends']);
  }
}