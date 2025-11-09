import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BookListComponent } from './book-list/book-list.component';
import { AddbookComponent } from './addbook/addbook.component';
import { EditbookComponent } from './editbook/editbook.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';


export const routes: Routes = [
    // { path: '', redirectTo: 'login', pathMatch: 'full' },
    {path:"login",component:LoginComponent},
    {path:"home",component:HomeComponent},
    {path:"booklist",component:BookListComponent},
    {path:"addbook",component:AddbookComponent},
    {path:"editbook/:id",component:EditbookComponent},
    {path:"register",component:RegisterComponent}
];
