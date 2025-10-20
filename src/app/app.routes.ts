import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { SobreMi } from './components/sobre-mi/sobre-mi';
import { Hobbies } from './components/hobbies/hobbies';
import { Galeria } from './components/galeria/galeria';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
    {path: '', component:Inicio, title: 'Inicio'},
    {path: 'sobre-mi', component:SobreMi, title: 'Sobre Mí'},
    {path: 'hobbies', component:Hobbies, title: 'Mis hobbies'},
    {path: 'galeria', component:Galeria, title: 'Galería'},
    {path: 'contacto', component:Contacto, title: 'Contacto'},
    {path: '**', redirectTo: ''},
];
