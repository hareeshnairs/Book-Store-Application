import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Book } from '../book';
import { FormsModule } from '@angular/forms';
import { BookService } from '../book.service';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-book-list',
  imports: [CommonModule,FormsModule,RouterLink],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css'
})
export class BookListComponent {

 books:Book[]=[];
 booksbackup:Book[]=[];
 searchString:string="";
  constructor(private bookserv:BookService,private router:Router)
  {
    // this.books=[
    //   {
    //     "name":"Hareesh",
    // "authour":"mas",
    // "price":3000
    //   },
    //   {
    //     "name":"Jijin",
    // "authour":"mas",
    // "price":3000
    //   }
    // ]
    this.fetchBooks();
    
  }

  fetchBooks()
  {
    this.bookserv.fetchBooks().subscribe(result=>{this.books=result;
      this.booksbackup=result;
      this.onSearchChange();
    })
  }

  editpage(id?:number)
  {

    this.router.navigate(["/editbook",id  ]);
    
    
  }

  onSearchChange()
  {
    this.bookserv.searchBox(this.searchString).subscribe(result=>
    {
      this.books=result;

    }
    )
  }

  showingavailablepage()
  {
    this.books=this.booksbackup;
    this.router.navigate(["/booklist"])
  }

}
