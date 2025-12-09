import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './core/home/home.component';
import { NotfoundComponent } from './core/notfound/notfound.component';
import { SuggestionListComponent } from './features/suggestions/suggestion-list/suggestion-list.component';
import { SuggestionDetailsComponent } from './features/suggestions/suggestion-details/suggestion-details.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' }, // route par défaut
  { path: 'home', component: HomeComponent },
  //load juste module sugg et on neglige les autres modules 
    {
  path: 'suggestions',
  loadChildren: () => import('./features/suggestions/suggestions.module').then(m => m.SuggestionsModule)
},
  { path: '**', component: NotfoundComponent } // 404


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
