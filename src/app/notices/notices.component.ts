import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';  // For ngForm usage

// Import CommonModule and FormsModule for directives like ngIf, ngFor, ngModel, etc.
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

declare var bootstrap: any;

@Component({
  selector: 'app-notices',
  templateUrl: './notices.component.html',
  styleUrls: ['./notices.component.css'],
  standalone: true,  // Since this is a standalone component
  imports: [CommonModule, FormsModule]  // Import CommonModule and FormsModule here
})
export class NoticesComponent implements OnInit {
  notices: any[] = [];
  editNotice: any = {};
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadNotices();
  }

  loadNotices(): void {
    this.loading = true;
    this.http.get<any[]>('http://localhost:3000/api/notices').subscribe({
      next: data => {
        this.notices = data;
        this.loading = false;
      },
      error: err => {
        console.error('Failed to load notices', err);
        this.loading = false;
      }
    });
  }

  openEdit(id: string): void {
    const notice = this.notices.find(n => n._id === id);
    if (notice) {
      this.editNotice = { ...notice };

      // Show modal
      const modalElement = document.getElementById('editModal');
      if (modalElement) {
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
      }
    }
  }

  saveEdit(): void {
    if (!this.editNotice._id) return;

    this.http.put(`http://localhost:3000/api/notices/${this.editNotice._id}`, this.editNotice).subscribe({
      next: () => {
        this.loadNotices();
        const modalElement = document.getElementById('editModal');
        if (modalElement) {
          const modal = bootstrap.Modal.getInstance(modalElement);
          modal?.hide();
        }
      },
      error: err => {
        console.error('Failed to update notice', err);
      }
    });
  }

  deleteNotice(id: string): void {
    if (confirm('Are you sure you want to delete this notice?')) {
      this.http.delete(`http://localhost:3000/api/notices/${id}`).subscribe({
        next: () => {
          this.loadNotices();
        },
        error: err => {
          console.error('Failed to delete notice', err);
        }
      });
    }
  }
}
