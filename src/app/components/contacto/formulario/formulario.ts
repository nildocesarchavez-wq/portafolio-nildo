import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-formulario-contacto',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './formulario.html',
    styleUrls: ['./formulario.css']
})
export class Formulario {
  @Input() tituloFormulario: string = ''; // Usando input para el título del formulario
  @Output() formularioEnviado = new EventEmitter<string>(); // Usando output para emitir evento al enviar el formulario
  
  nombre: string = '';
  email: string = '';
  mensaje: string = '';
  
  actualizarNombre(evento: any): void {
      this.nombre = evento.target.value;
  }
  
  actualizarEmail(evento: any): void {
      this.email = evento.target.value;
  }
  
  actualizarMensaje(evento: any): void {
      this.mensaje = evento.target.value;
  }
  
  enviar(): void {
      if (this.nombre && this.email && this.mensaje) {
          this.formularioEnviado.emit(this.nombre);
          this.nombre = '';
          this.email = '';
          this.mensaje = '';
      } else {
          alert('Por favor completa todos los campos');
      }
  }
}
