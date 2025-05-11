import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  standalone:false
})
export class AdminDashboardComponent implements OnInit {
  title = '';
  description = '';
  category = 'Academic';
  file: File | null = null;
  message = '';
  error = false;
  isLoading = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.hideSpinner();
  }

  onFileChange(event: any) {
    this.file = event.target.files[0];
  }

  submitForm(event: Event) {
    event.preventDefault();
    this.showSpinner();

    const formData = new FormData();
    formData.append('title', this.title);
    formData.append('description', this.description);
    formData.append('category', this.category);
    if (this.file) {
      formData.append('file', this.file);
    }

    this.http.post('http://localhost:5000/notices', formData).subscribe({
      next: () => {
        this.message = 'Notice published successfully!';
        this.error = false;
        this.resetForm();
      },
      error: (err) => {
        this.message = err?.error?.message || 'Failed to publish notice.';
        this.error = true;
      },
      complete: () => {
        this.hideSpinner();
      }
    });
  }

  resetForm() {
    this.title = '';
    this.description = '';
    this.category = 'Academic';
    this.file = null;
  }

  showSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
      spinner.style.display = 'block';
    }
  }

  hideSpinner() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
      spinner.style.display = 'none';
    }
  }
}
