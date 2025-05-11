import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Modal } from 'bootstrap';  
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notice',
  templateUrl: './notice.component.html',
  styleUrls: ['./notice.component.css'],
  standalone: false, 

})
export class NoticeComponent implements OnInit {
  notices: any[] = [];
  selectedNotice: any = {};
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadNotices();
  }

  loadNotices(): void {
    this.loading = true;
    this.http.get<any[]>('http://localhost:5000/notices').subscribe({
      next: (data) => {
        this.notices = data;
        this.loading = false;
      },
      error: () => {
        alert('Error loading notices');
        this.loading = false;
      }
    });
  }

  openEdit(notice: any): void {
    this.selectedNotice = { ...notice };
    const modalEl = document.getElementById('editModal');
    if (modalEl) {
      new Modal(modalEl).show();  
    }
  }

  saveEdit(): void {
    const id = this.selectedNotice._id;
    this.http.put(`http://localhost:5000/notices/${id}`, this.selectedNotice).subscribe({
      next: () => {
        this.loadNotices();
        alert('Notice updated successfully');
        const modalEl = document.getElementById('editModal');
        if (modalEl) {
          Modal.getInstance(modalEl)?.hide();  
        }
      },
      error: () => {
        alert('Error updating notice');
      }
    });
  }

  deleteNotice(id: string): void {
    if (confirm('Are you sure?')) {
      this.http.delete(`http://localhost:5000/notices/${id}`).subscribe({
        next: () => {
          this.loadNotices();
          alert('Notice deleted');
        },
        error: () => {
          alert('Error deleting notice');
        }
      });
    }
  }
}
