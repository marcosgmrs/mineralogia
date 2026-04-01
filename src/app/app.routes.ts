import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalogo } from './pages/catalogo/catalogo';
import { Quiz } from './pages/quiz/quiz';
import { Sobre } from './pages/sobre/sobre';
import { MineralDetalhe } from './pages/mineral-detalhe/mineral-detalhe';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'catalogo', component: Catalogo },
  { path: 'mineral/:id', component: MineralDetalhe },
  { path: 'quiz', component: Quiz },
  { path: 'sobre', component: Sobre }
]