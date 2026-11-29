import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({selector: 'hsm-root', standalone: true, imports: [RouterLink, RouterOutlet], templateUrl: './app.component.html', styleUrl: './app.component.scss', changeDetection: ChangeDetectionStrategy.OnPush})
export class AppComponent implements OnInit {
  darkMode = false;

  ngOnInit(): void {
    this.darkMode = localStorage.getItem('hsm-theme') === 'dark';
    this.applyTheme();
  }

  toggleTheme(): void {
    this.darkMode = !this.darkMode;
    localStorage.setItem('hsm-theme', this.darkMode ? 'dark' : 'light');
    this.applyTheme();
  }

  private applyTheme(): void {
    document.documentElement.classList.toggle('dark-theme', this.darkMode);
  }
}
