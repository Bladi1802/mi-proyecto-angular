import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-setting-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './setting-card.component.html',
  styleUrl: './setting-card.component.css'
})
export class SettingCardComponent {
  // Recibe el título de la tarjeta desde el componente padre
  @Input() title: string = '';

  // Recibe una descripción para explicar la función de la tarjeta
  @Input() description: string = '';
}