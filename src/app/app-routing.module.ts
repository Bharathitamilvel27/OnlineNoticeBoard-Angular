import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { NoticeComponent } from './notice/notice.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { IndexComponent } from './index/index.component';
import { LoginComponent } from './auth/login/login.component';  // ✅ Import fixed

const routes: Routes = [
  { path: '', component: IndexComponent },
  { path: 'home', component: HomeComponent },
  { path: 'notices', component: NoticeComponent },
  { path: 'index', component: IndexComponent },
  { path: 'admin-dashboard', component: AdminDashboardComponent },
  { path: 'login', component: LoginComponent },  // ✅ Will now work
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
