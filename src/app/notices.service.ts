import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class NoticesService {
  private apiUrl = 'http://localhost:5000/notices'; 

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object // Inject PLATFORM_ID to check platform
  ) {}

  getNotices(): Observable<any[]> {
   
    if (isPlatformBrowser(this.platformId)) {
      return this.http.get<any[]>(this.apiUrl); 
    } else {
      
      return new Observable<any[]>((observer) => {
        observer.next([]); 
        observer.complete();
      });
    }
  }
}
