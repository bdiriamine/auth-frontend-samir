import { Component, OnInit, HostListener } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar implements OnInit {
  isLoggedIn = false;
  userName: string = '';
  isMobileMenuOpen = false;
  isDropdownOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      this.isLoggedIn = !!user;
      if (user && user.name) {
        this.userName = user.name;
      } else {
        this.userName = '';
      }
    });
  }


  getUserInitial(): string {
    return this.userName && this.userName.length > 0 
      ? this.userName.charAt(0).toUpperCase() 
      : 'U';
  }

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  logout(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.isDropdownOpen = false;
        this.isMobileMenuOpen = false;

      },
      error: (error) => {
        console.error('Logout error:', error);
   
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        this.isLoggedIn = false;
        this.userName = '';
        this.router.navigate(['/login']);
      }
    });
  }

  
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    const dropdownElement = document.querySelector('.relative');
    
    if (dropdownElement && !dropdownElement.contains(target)) {
      this.isDropdownOpen = false;
    }
  }
}