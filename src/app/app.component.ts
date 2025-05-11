import { Component, OnInit } from '@angular/core';
import { NoticesService } from './notices.service';  // Assuming you have a service to handle notices

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone:false
})
export class AppComponent implements OnInit {
  notices: any[] = [];

  constructor(private noticesService: NoticesService) {}

  ngOnInit() {
    this.getNotices();
  }

  getNotices() {
    this.noticesService.getNotices().subscribe(
      (data) => {
        this.notices = data;
      },
      (error) => {
        console.error('Error fetching notices:', error);
      }
    );
  }
}
