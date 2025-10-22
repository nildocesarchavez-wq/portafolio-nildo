import { Component } from '@angular/core';
import { Foto } from '../../../../modelo/foto';
import { GaleriaService } from '../../../../servicios/galeria.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-destacadas',
  imports: [CommonModule, FormsModule],
  templateUrl: './destacadas.html',
  styleUrl: './destacadas.css'
})
export class Destacadas {
  fotos: Foto[] = [];
  mostrarGaleria: boolean = true;

  constructor(private galeriaService: GaleriaService) {}

  ngOnInit(): void {
      this.fotos = this.galeriaService.obtenerFotos();
  }
}
