import { Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { MatToolbar } from '@angular/material/toolbar';
import { MatToolbarRow } from '@angular/material/toolbar';

@Component({
  selector: 'app-toolbar',
  imports: [MatIcon, MatToolbar, MatToolbarRow],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent {

   toggleSideNav () {
    console.log('toggleSideNav called');
  }
}
