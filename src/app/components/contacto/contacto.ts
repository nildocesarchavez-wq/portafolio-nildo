import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Formulario } from './formulario/formulario';

@Component({
  selector: 'app-contacto',
  imports: [CommonModule, FormsModule, Formulario],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css'
})
export class Contacto {
  titulo: string = 'Completa el formulario';
  mensajeExito: string = '';

  mostrarMensaje(nombre: string): void {
      this.mensajeExito = `¡Gracias ${nombre}! Tu mensaje fue enviado.`;
  }
}
