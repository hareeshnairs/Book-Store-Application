import { Component, OnInit } from '@angular/core';
import { Router, RouterEvent, RouterLink, RouterOutlet,NavigationStart} from '@angular/router';
import { BookListComponent } from './book-list/book-list.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule,RouterLink,LoginComponent,RegisterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'BookApp';
  pagecontroller:string = "";

  constructor(private router:Router)
  {
   this.pagecontroller="login";
  }
  ngOnInit() {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        if (event.navigationTrigger === 'popstate') {
          // User clicked back/forward button
          console.log('Back or Forward button clicked');

          // Redirect to login component
          this.pagecontroller='login';
          this.router.navigate(['/login']);
        }
      }
    });
  }

  loginevent()
  {
    this.pagecontroller='';
  }

  registerevent()
  {
    console.log("event worked")
    this.pagecontroller='register';
  }

  loginshowevent()
  {
    this.pagecontroller="login";
  }

  showlogin()
  {
    this.loginshowevent();
  }
}
