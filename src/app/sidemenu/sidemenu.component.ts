import { Component, inject } from '@angular/core';
import { IconbuttonComponent } from "../iconbutton/iconbutton.component";
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidemenu',
  imports: [IconbuttonComponent],
  templateUrl: './sidemenu.component.html',
  styleUrl: './sidemenu.component.css'
})
export class SidemenuComponent {

  private router = inject(Router);

  onMenuClick(val:string) {
    this.router.navigate([val]);
  }
}
