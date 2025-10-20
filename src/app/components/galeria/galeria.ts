import { Component } from '@angular/core';
import { Destacadas } from './fotos/destacadas/destacadas';
import { Viajes } from './fotos/viajes/viajes';
import { Recientes } from './fotos/recientes/recientes';

@Component({
  selector: 'app-galeria',
  imports: [Destacadas, Viajes, Recientes],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css'
})
export class Galeria {

}
