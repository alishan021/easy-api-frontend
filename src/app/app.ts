import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Forms } from './comp/forms/forms';
import { Projects as ProjectsComp } from './comp/projects/projects';

@Component({
  selector: 'app-root',
  imports: [Forms, ProjectsComp],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

 
  showNewProjectForm = signal(false);;

  toggleProjectForm() {
    this.showNewProjectForm.update( value => !value);
    console.log('clicked ' + this.showNewProjectForm)
  }

}
