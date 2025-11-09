import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Route, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Book } from '../book';
import { BookService } from '../book.service';

@Component({
  selector: 'app-editbook',
  imports: [RouterLink,CommonModule,RouterLinkActive,FormsModule],
  templateUrl: './editbook.component.html',
  styleUrl: './editbook.component.css'
})
export class EditbookComponent {

  constructor(private viewinfileds:BookService, private route:ActivatedRoute,private router:Router)
{
  this.view();

}


  books:Book={
  "name":"",
  "authour":"",
  "price":0
}

view()
{
  const idParam = this.route.snapshot.paramMap.get('id');
  const id = idParam ? +idParam : 0; // Convert to number
  this.viewinfileds.view(idParam).subscribe(result=>{
    this.books=result;
  })
}

onSubmit()
{
  const idParam = this.route.snapshot.paramMap.get('id');
  const id = idParam ? +idParam : 0; // Convert to number
  this.viewinfileds.update(idParam,this.books).subscribe(result=>{
    this.router.navigate(["/booklist"]);
  })
}




}
