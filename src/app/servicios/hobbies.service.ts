import { Injectable } from '@angular/core';
import { Hobbie } from '../modelo/hobbie';

@Injectable({
  providedIn: 'root'
})
export class HobbiesService {
  
  private hobbies: Hobbie[] = [
    {
      id: 1,
      icon: '🚴',
      title: 'Andar en Bicicleta',
      description: 'Explorar rutas y paisajes sobre dos ruedas es mi forma favorita de ejercicio. Me encanta la sensación de libertad y aventura que proporciona cada recorrido.',
      tags: ['Montaña', 'Resistencia', 'Exploración']
    },
    {
      id: 2,
      icon: '🥾',
      title: 'Caminar o Senderismo',
      description: 'Caminar por la naturaleza me permite desconectar del ruido urbano y conectar con el entorno natural. Es mi terapia y meditación en movimiento.',
      tags: ['Naturaleza', 'Contemplación']
    },
    {
      id: 3,
      icon: '⚽',
      title: 'Jugar Fútbol',
      description: 'El deporte rey no solo mantiene mi condición física, sino que también refuerza valores de trabajo en equipo, estrategia y compañerismo.',
      tags: ['Equipo', 'Estrategia', 'Competición']
    },
    {
      id: 4,
      icon: '🏋️',
      title: 'Hacer Ejercicio en Casa',
      description: 'Mantener una rutina constante de ejercicio con pesas y pilates es fundamental para mi bienestar. Me ayuda a mantener energía, disciplina y claridad mental.',
      tags: ['Disciplina', 'Salud', 'Pesas', 'Pilates']
    },
    {
      id: 5,
      icon: '📚',
      title: 'Leer Libros o Revistas',
      description: 'Los libros y revistas son ventanas a otros mundos, ideas y perspectivas. Disfruto tanto la ficción que estimula la imaginación como los textos que amplían mi conocimiento.',
      tags: ['Aprendizaje', 'Imaginación', 'Reflexión']
    },
    {
      id: 6,
      icon: '✍️',
      title: 'Escribir',
      description: 'Escribir me permite organizar mis pensamientos y expresar mis ideas. Ya sea en un diario personal o en un blog, la escritura es mi forma de reflexionar sobre experiencias y compartir conocimientos.',
      tags: ['Diario', 'Blog', 'Expresión']
    },
    {
      id: 7,
      icon: '🎨',
      title: 'Pintar o Dibujar',
      description: 'El arte visual me permite expresar emociones y ver el mundo desde diferentes perspectivas. Cada trazo y cada color es una forma de comunicación sin palabras.',
      tags: ['Arte', 'Expresión', 'Creatividad']
    },
    {
      id: 8,
      icon: '🎸',
      title: 'Tocar un Instrumento Musical',
      description: 'Tocar un instrumento musical es mi vía de escape creativa. La música me permite expresar emociones que las palabras no pueden capturar y desarrollar mi sensibilidad artística. Es un lenguaje universal que trasciende barreras.',
      tags: ['Creatividad', 'Expresión', 'Armonía']
    }
  ];

  constructor() { }

  getHobbies(): Hobbie[] {
    return this.hobbies;
  }

  getHobbieById(id: number): Hobbie | undefined {
    return this.hobbies.find(hobby => hobby.id === id);
  }

  getTotalHobbies(): number {
    return this.hobbies.length;
  }
}