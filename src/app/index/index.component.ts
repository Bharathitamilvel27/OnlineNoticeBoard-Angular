import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';  // Import Router for navigation
import { HttpClient } from '@angular/common/http';
import { NoticesService } from '../notices.service';

@Component({
  selector: 'app-index',
  templateUrl: './index.component.html',
  styleUrls: ['./index.component.css'],
  standalone:false
})
export class IndexComponent implements OnInit {
  notices: any[] = [];
  loading = true;
  error = false;

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    this.loadNotices(); // Fetch notices when the component loads
  }

  loadNotices(): void {
    this.http.get<any[]>('http://localhost:5000/notices').subscribe({
      next: data => {
        this.notices = data;
        this.loading = false;
      },
      error: err => {
        console.error('Error fetching notices:', err);
        this.error = true;
        this.loading = false;
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);  // Navigate to LoginComponent
  }
}
