import { Injectable } from '@angular/core';
import { Foto } from '../modelo/foto';

@Injectable({
  providedIn: 'root'
})
export class GaleriaService {

    obtenerFotos(): Foto[] {
        return [
            {
                titulo: '',
                url: 'img/destacadas/amigosHallo.jpeg',
                esFavorita: true
            },
            {
                titulo: '',
                url: 'img/destacadas/amigosChill.jpeg',
                esFavorita: false
            },
            {
                titulo: 'Con Amigos',
                url: 'img/destacadas/compasUniDepGan.jpeg',
                esFavorita: true
            },
            {
                titulo: '',
                url: 'img/destacadas/compasUniDep.jpeg',
                esFavorita: false
            },
            {
                titulo: '',
                url: 'img/destacadas/compasuniDep1.jpeg',
                esFavorita: false
            },
            {
                titulo: '',
                url: 'img/destacadas/yoExam.jpeg',
                esFavorita: false
            },
            {
                titulo: '',
                url: 'img/destacadas/yoJoker.jpeg',
                esFavorita: false
            },
            {
                titulo: '',
                url: 'img/destacadas/yoNoche.jpeg',
                esFavorita: false
            },
        ];
    }  
}
