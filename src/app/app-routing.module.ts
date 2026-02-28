import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductComponent } from './product/product.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { SuggestionFormComponent } from './features/suggestions/suggestion-form/suggestion-form.component';
import { ListSuggestionComponent } from './suggestion/list-suggestion/list-suggestion.component';


const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'product', component: ProductComponent },
  { path: 'suggestion', component: ListSuggestionComponent },
  //{ path:'suggestion' , loadChildren: () => import('./suggestion/suggestion.module').then(m=>m.SuggestionModule)},
  { path: '**', component: NotFoundComponent },
  { path: 'add-suggestion', component: SuggestionFormComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
