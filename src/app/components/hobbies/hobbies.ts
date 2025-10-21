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

  constructor(private hobbiesService: HobbiesService) { }

  ngOnInit(): void {
    this.hobbies = this.hobbiesService.getHobbies();
    this.totalHobbies = this.hobbiesService.getTotalHobbies();
  }
}
