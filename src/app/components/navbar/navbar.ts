import { Component, inject, signal } from '@angular/core';
import { ContentService } from '../../services/content.service';
import { ScrollService } from '../../services/scroll.service';
import { Logo } from '../../shared/logo/logo';

@Component({
  selector: 'app-navbar',
  imports: [Logo],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  protected scroll = inject(ScrollService);
  protected links = inject(ContentService).navLinks;
  protected open = signal(false);
}
