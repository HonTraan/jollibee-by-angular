import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-jollibee',
  imports: [CommonModule],
  templateUrl: './jollibee.component.html',
  styleUrl: './jollibee.component.scss',
})
export class JollibeeComponent {
  @Input() item: any;
}
