import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLinkActive } from '@angular/router';
import { Book } from '../book';
import { BookService } from '../book.service';

@Component({
  selector: 'app-addbook',
  imports: [RouterLinkActive,CommonModule,FormsModule],
  templateUrl: './addbook.component.html',
  styleUrl: './addbook.component.css'
})
export class AddbookComponent {

  constructor(private bookserv:BookService, private router:Router)
  {}

books:Book={
  "name":"",
  "authour":"",
  "price":0
}

getbook()
{
  this.router.navigate(['/booklist']);
}

postbook()
{

  this.bookserv.postBook(this.books).subscribe(result=>
  {
    console.log("result",result);
    this.getbook();
  }
  )

}

onSubmit()
{
  this.postbook();
}
}

