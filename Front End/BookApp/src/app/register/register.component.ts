import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../user';
import { BookService } from '../book.service';

@Component({
  selector: 'app-register',
  imports: [RouterLink,RouterLinkActive,FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  @Output() loginshowevent = new EventEmitter<any>();

  constructor(private route:Router,private registerservice:BookService)
  {

  }

  User:User={
    "email":"",
    "password":""
  }
  mobile:number=0;

gotologin()
{
  this.loginshowevent.emit();
}

registeruser()
{
  console.log("clicked")
  this.registerservice.registeruser(this.User).subscribe(result=>
  {
    if(result != null)
    {
      alert("Registered sucessfully");
    this.loginshowevent.emit();
    }
    
  }
  );
}

}
