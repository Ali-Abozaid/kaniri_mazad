import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  readonly navLinks = [
    { label: 'الرئيسية', path: '/' },
    { label: 'المزادات', path: '/auctions/1' },
    { label: 'البيع المباشر', path: '/', fragment: 'direct-sales' },
    { label: 'لوحة الإدارة', path: '/admin' },
  ];
}
