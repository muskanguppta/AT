
import { Component, ElementRef, HostListener, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


type CourseLite = { id: string; title: string };
type UserLite = {
  id?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  track?: string;
  avatarUrl?: string;
};

@Component({
  imports: [CommonModule, HttpClientModule, FormsModule],
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
  standalone: true,
})
export class Header implements OnInit {
   productName = 'Product Name';
  searchText = '';
  showSuggestions = false;
  showProfileMenu = false;
  notificationCount = 0;

  // Data
  allCourseTitles: CourseLite[] = [];
  suggestions: CourseLite[] = [];
  user: UserLite | null = null;

  constructor(private http: HttpClient, private el: ElementRef) {
    // 1) load user (prefer localStorage as per your login logic)
    const saved = localStorage.getItem('user');
    if (saved) {
      const u = JSON.parse(saved);
      this.user = {
        id: u.id,
        firstName: u.firstName || u.username,
        lastName: u.lastName || '',
        role: u.role || 'User',
        track: u.track || 'Design',
        avatarUrl: u.avatarUrl || 'https://thf.bing.com/th/id/OIP.coK-iHlZGRCAEaDfxHsIsgHaD3?w=320&h=180&c=7&r=0&o=7&cb=thfc1&pid=1.7&rm=3'
      };
    } else {
      // fallback to a default user from json-server
      this.http.get<any>('http://localhost:3001/users/1').subscribe({
        next: (u) =>
          (this.user = {
            id: u?.id,
            firstName: u?.firstName || u?.username || 'User',
            lastName: u?.lastName || '',
            role: u?.role || 'User',
            track: u?.track || 'Design',
            avatarUrl: u?.avatarUrl || 'assets/images/avatar.png'
          }),
        error: () =>
          (this.user = {
            firstName: 'Harry',
            lastName: 'Shimron',
            role: 'DC Software Engineer II',
            track: 'Design',
            avatarUrl: 'assets/images/avatar.png'
          })
      });
    }

    // 2) load course titles for autocomplete
    this.http.get<any[]>('http://localhost:3001/courses').subscribe({
      next: (courses) =>
        (this.allCourseTitles = (courses || []).map((c) => ({
          id: c.id,
          title: c.title
        })))
    });
  }
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  onSearchChange() {
    const q = (this.searchText || '').toLowerCase().trim();
    if (!q) {
      this.suggestions = [];
      this.showSuggestions = false;
      return;
    }
    this.suggestions = this.allCourseTitles
      .filter((c) => c.title.toLowerCase().includes(q))
      .slice(0, 8);
    this.showSuggestions = this.suggestions.length > 0;
  }

  clearSearch() {
    this.searchText = '';
    this.suggestions = [];
    this.showSuggestions = false;
  }

  selectSuggestion(c: CourseLite) {
    this.searchText = c.title;
    this.showSuggestions = false;
  }

  toggleProfileMenu() {
    this.showProfileMenu = !this.showProfileMenu;
  }

  // Close menus on outside click or ESC
  @HostListener('document:click', ['$event'])
  onDocClick(ev: MouseEvent) {
    const within = this.el.nativeElement.contains(ev.target as Node);
    if (!within) {
      this.showProfileMenu = false;
      this.showSuggestions = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    this.showProfileMenu = false;
    this.showSuggestions = false;
  }

  // derived
  get displayName(): string {
    if (!this.user) return '';
    const fn = this.user.firstName ?? '';
    const ln = this.user.lastName ?? '';
    return `${fn} ${ln}`.trim();
  }
}
