import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
  imports: [CommonModule, FormsModule, RouterModule]
})
export class AdminDashboardComponent {
  constructor(private http: HttpClient) {}

  showMessage(message: string, isError = false) {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
      messageDiv.innerHTML = `
        <div class="alert alert-${isError ? 'danger' : 'success'}">
          ${message}
        </div>
      `;
      setTimeout(() => messageDiv.innerHTML = '', 3000);
    }
  }

  showLoading(show: boolean) {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) spinner.style.display = show ? 'block' : 'none';
  }

  onSubmit(e: Event) {
    e.preventDefault();
    this.showLoading(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData();

    formData.append('title', (form.querySelector('#title') as HTMLInputElement).value);
    formData.append('description', (form.querySelector('#description') as HTMLTextAreaElement).value);
    formData.append('category', (form.querySelector('#category') as HTMLSelectElement).value);

    const fileInput = form.querySelector('#file') as HTMLInputElement;
    if (fileInput?.files?.[0]) {
      formData.append('file', fileInput.files[0]);
    }

    this.http.post('http://localhost:5000/notices', formData).subscribe({
      next: () => {
        this.showMessage('Notice published successfully!');
        form.reset();
        this.showLoading(false);
      },
      error: (err) => {
        this.showMessage('Error: ' + err.message, true);
        this.showLoading(false);
      }
    });
  }
}
