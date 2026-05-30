import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SearchBarComponent } from '../../components/general/search-bar/search-bar.component';

@Component({
  selector: 'app-explore',
  imports: [
    CommonModule,
    SearchBarComponent
  ],
  templateUrl: './explore.component.html',
  styleUrl: './explore.component.css',
})
export class ExploreComponent {

  public Test(searchTerm: string) {
    console.log(searchTerm);
  }

}
