import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-header',
  imports: [CommonModule, FormsModule, MatSelectModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
speed = 1;
  @Output() speedChange = new EventEmitter<number>();

  changeSpeed() {
    this.speedChange.emit(this.speed);
  }
}
