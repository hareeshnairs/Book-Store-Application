import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { BookListComponent } from './book-list/book-list.component';
import { AddbookComponent } from './addbook/addbook.component';
import { EditbookComponent } from './editbook/editbook.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { authGuard } from './guards/auth.guard';


export const routes: Routes = [
    // { path: '', redirectTo: 'login', pathMatch: 'full' },
    {path:"login",component:LoginComponent},
    {path:"home",component:HomeComponent,canActivate: [authGuard]},
    {path:"booklist",component:BookListComponent,canActivate: [authGuard]},
    {path:"addbook",component:AddbookComponent,canActivate: [authGuard]},
    {path:"editbook/:id",component:EditbookComponent,canActivate: [authGuard]},
    {path:"register",component:RegisterComponent}
];
