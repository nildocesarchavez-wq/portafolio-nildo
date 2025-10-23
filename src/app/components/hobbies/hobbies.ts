import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Hobbie } from '../../modelo/hobbie';
import { HobbiesService } from '../../servicios/hobbies.service';

@Component({
  selector: 'app-hobbies',
  imports: [CommonModule, FormsModule],
  templateUrl: './hobbies.html',
  styleUrl: './hobbies.css'
})
export class Hobbies {
  hobbies: Hobbie[] = [];
  totalHobbies: number = 0;
  cargando: boolean = false; // Variable para mostrar/ocultar el mensaje de carga

  constructor(private hobbiesService: HobbiesService) { }

  // Se ejecuta cuando el componente se inicia
  async ngOnInit() {
    this.cargando = true; // Mostrar mensaje de carga
    // Simular espera de 2 segundos (como si cargara de internet)
    await this.esperarDosSegundos();

    // Obtener los hobbies del servicio
    this.hobbies = this.hobbiesService.getHobbies();
    this.totalHobbies = this.hobbiesService.getTotalHobbies();

    this.cargando = false; // Ocultar mensaje de carga
  }

  // Función que espera 2 segundos
  esperarDosSegundos(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, 2000);
    });
  }
}