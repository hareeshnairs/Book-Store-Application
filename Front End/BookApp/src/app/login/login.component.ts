import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Route, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../user';
import { BookService } from '../book.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule,RouterLink,RouterLinkActive],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  constructor(private route:Router,private userservice:BookService)
  {

  }
@Output() loginevent = new EventEmitter<any>();
@Output() registerevent = new EventEmitter<any>();


Users:User=
{
 "email": " ",
 "password": ""

}

  onLogin()
  {
    localStorage.removeItem('token');
    this.userservice.LoginUser(this.Users).subscribe(result=>
    {
      console.log(result);
      
      localStorage.setItem("token",result);

      if(result != null)
      {
        this.loginevent.emit();
        this.route.navigate(["/home"])
      }
    })
  }

  register()
  {
    console.log("event sent")
    this.registerevent.emit();
    // this.route.navigate(["/register"]);
  }

}
