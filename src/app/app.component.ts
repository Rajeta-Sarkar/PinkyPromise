import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* Navigation */
    .navbar {
      background: linear-gradient(135deg, #e91e63, #c2185b);
      padding: 1rem 0;
      box-shadow: 0 2px 10px rgba(233, 30, 99, 0.3);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      color: white;
      font-size: 1.5rem;
      font-weight: bold;
    }

    .brand-icon {
      font-size: 2rem;
    }

    .nav-toggle {
      display: none;
      background: none;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
      padding: 5px 10px;
    }

    .nav-menu {
      display: flex;
      list-style: none;
      gap: 20px;
      margin: 0;
      padding: 0;
    }

    .nav-menu li a {
      color: white;
      text-decoration: none;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .nav-menu li a:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: translateY(-2px);
    }

    .nav-menu li a.active {
      background: rgba(255, 255, 255, 0.25);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }

    /* Main Content */
    .main-content {
      flex: 1;
      padding: 20px 0;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 20px;
    }

    /* Footer */
    .footer {
      background: #f5f5f5;
      padding: 20px 0;
      text-align: center;
      color: #666;
      border-top: 1px solid #e0e0e0;
      margin-top: auto;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .nav-toggle {
        display: block;
      }

      .nav-menu {
        display: none;
        flex-direction: column;
        width: 100%;
        padding: 20px 0;
        gap: 10px;
      }

      .nav-menu.active {
        display: flex;
      }

      .nav-container {
        flex-wrap: wrap;
      }

      .nav-menu li a {
        display: block;
        text-align: center;
        padding: 12px;
      }
    }
  `]
})
export class AppComponent {
  title = 'Period Tracker';
  currentYear = new Date().getFullYear();
  navOpen = signal(false);

  toggleNav(): void {
    this.navOpen.update(value => !value);
  }

  closeNav(): void {
    this.navOpen.set(false);
  }
}