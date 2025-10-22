import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Foto } from '../../modelo/foto';
import { GaleriaService } from '../../servicios/galeria.service';

@Component({
  selector: 'app-galeria',
  imports: [CommonModule, FormsModule],
  templateUrl: './galeria.html',
  styleUrl: './galeria.css'
})
export class Galeria {
  fotos: Foto[] = [];
  mostrarGaleria: boolean = true;

  constructor(private galeriaService: GaleriaService) {}

  ngOnInit(): void {
      this.fotos = this.galeriaService.obtenerFotos();
  }
}
