import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-profile-form',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './profile-form.component.html',
  styleUrl: './profile-form.component.css'
})
export class ProfileFormComponent {
  name: string = 'Bladimir Mejia';
  email: string = 'bladimir@example.com';

  // Envía los datos del formulario al componente padre
  @Output() saveProfile = new EventEmitter<{ name: string; email: string }>();

  save(): void {
    this.saveProfile.emit({
      name: this.name,
      email: this.email
    });
  }
}