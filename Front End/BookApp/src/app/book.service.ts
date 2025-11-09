import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Book } from './book';
import { isEmpty } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private getUrl="http://localhost:8080/book/getBooks";
  private addbookUrl="http://localhost:8080/book/addbook";
  private getbyidurl ="http://localhost:8080/book/getById/";
  private updateUrl="http://localhost:8080/book/UpdateBook/";
  private searchUrl="http://localhost:8080/book/search/";


//Related To Userlogin

private loginTokenUrl="http://localhost:8080/login";
private registerUrl = "http://localhost:8080/userRegistering";


  constructor(private http:HttpClient) { }

  fetchBooks()
  {
    return this.http.get<Book[]>(this.getUrl)
  }

  postBook(book:Book)
  {
    return this.http.post(this.addbookUrl,book);
  }

  view(idParam:any)
  {
    return this.http.get<Book>(this.getbyidurl+idParam);
  }

  update(idparam:any,books:Book)
  {
    return this.http.put(this.updateUrl+idparam,books);
  }

  searchBox(searchBox:string)
  {
    return this.http.get<Book[]>(this.searchUrl+searchBox);
  }


  //Related to userlogin

  LoginUser(User:User)
  {
 return this.http.post(this.loginTokenUrl,User, { responseType: 'text' });
  }

  registeruser(user:User)
  {
    return this.http.post<User[]>(this.registerUrl,user);
  }
}
