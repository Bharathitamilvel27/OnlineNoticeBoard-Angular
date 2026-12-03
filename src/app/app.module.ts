import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { NoticesComponent } from './notices/notices.component';  // Import the standalone component
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    // Do not declare NoticesComponent here since it's a standalone component
  ],
  imports: [
    BrowserModule,
    CommonModule,  // CommonModule is still necessary for *ngIf and *ngFor
    FormsModule,   // FormsModule is required for ngModel
    RouterModule.forRoot([
      { path: 'notices', component: NoticesComponent }  // Add NoticesComponent to the routing configuration
    ]),
    NoticesComponent // Import NoticesComponent as a standalone component
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
