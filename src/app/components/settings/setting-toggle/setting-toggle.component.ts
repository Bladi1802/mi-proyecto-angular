import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-setting-toggle',
  standalone: true,
  imports: [MatSlideToggleModule],
  templateUrl: './setting-toggle.component.html',
  styleUrl: './setting-toggle.component.css'
})
export class SettingToggleComponent {
  // Texto que mostrará la opción
  @Input() label: string = '';

  // Estado inicial del switch
  @Input() checked: boolean = false;

  // Envía al componente padre el nuevo valor cuando cambia
  @Output() changed = new EventEmitter<boolean>();

  onToggle(value: boolean): void {
    this.checked = value;
    this.changed.emit(this.checked);
  }
}