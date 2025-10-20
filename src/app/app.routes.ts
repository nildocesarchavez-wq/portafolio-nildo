import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { SobreMi } from './components/sobre-mi/sobre-mi';
import { MisTrabajos } from './components/mis-trabajos/mis-trabajos';
import { Galeria } from './components/galeria/galeria';
import { Blog } from './components/blog/blog';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
    {path: '', component:Inicio, title: 'Inicio'},
    {path: 'sobre-mi', component:SobreMi, title: 'Sobre Mí'},
    {path: 'mis-trabajos', component:MisTrabajos, title: 'Mis Trabajos'},
    {path: 'galeria', component:Galeria, title: 'Galería'},
    {path: 'blog', component:Blog, title: 'Blog'},
    {path: 'contacto', component:Contacto, title: 'Contacto'},
    {path: '**', redirectTo: ''},
];
