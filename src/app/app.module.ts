import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app.component';
import { NoticeComponent } from './notice/notice.component';
import { HomeComponent } from './home/home.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { AppRoutingModule } from './app-routing.module';  // ✅ Import routing module here
import { IndexComponent } from './index/index.component';  // ✅ Include IndexComponent
import { NoticesService } from './notices.service'; // no 'services' folder
import { DatePipe } from '@angular/common';

import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    NoticeComponent,
    AdminDashboardComponent,
    IndexComponent,  // ✅ Add IndexComponent to declarations
    // Removed LoginComponent here since it's standalone
  ],
  imports: [
    BrowserModule,
    FormsModule,
    CommonModule,
   
    HttpClientModule,
    AppRoutingModule  // ✅ This replaces RouterModule.forRoot(routes)
  ],
  providers: [NoticesService, DatePipe],
  bootstrap: [AppComponent]
})
export class AppModule { }
