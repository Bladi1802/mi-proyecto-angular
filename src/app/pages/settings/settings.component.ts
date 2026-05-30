import { Component } from '@angular/core';
import { SettingCardComponent } from '../../components/settings/setting-card/setting-card.component';
import { SettingToggleComponent } from '../../components/settings/setting-toggle/setting-toggle.component';
import { ProfileFormComponent } from '../../components/settings/profile-form/profile-form.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports:[
    SettingCardComponent,
    SettingToggleComponent,
    ProfileFormComponent
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.css'
})
export class SettingsComponent {
  notificationsEnabled = true;
  darkModeEnabled = false;
  autoSaveEnabled = true;

  // Recibe el valor enviado desde el componente hijo mediante @Output
  updateSetting(setting: string, value: boolean): void {
    console.log(`${setting}: ${value}`);
  }

  // Recibe los datos del formulario desde el componente hijo
  saveProfile(data: { name: string; email: string }): void {
    console.log('Perfil guardado:', data);
    alert('Cambios guardados correctamente');
  }
}