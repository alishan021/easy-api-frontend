import { Component, signal, inject, output } from '@angular/core';
import { Projects } from '../../serv/projects';
import { IProject } from '../../interface/interfaces';
import { form, FormField } from '@angular/forms/signals';
import { LucideCircleX } from "@lucide/angular";
import { App } from '../../app';

@Component({
  selector: 'app-forms',
  imports: [FormField, LucideCircleX],
  templateUrl: './forms.html',
  styleUrl: './forms.css',
})
export class Forms {


  projectService = inject(Projects);

  projectModel = signal<IProject>({
    projectName: '',
    projectDescription: ''
  });

  projectForm = form(this.projectModel);

  closeProjectForm = output<boolean>();
  closeProjectFormEvent(value: boolean) {
    console.log('close' + value)
    this.closeProjectForm.emit(value);
  }

  newProject() {
    console.log(`project submission button clicked with data: ${JSON.stringify(this.projectModel())}`);
    this.projectService.postProject(this.projectModel()).subscribe({
      next: (res) => console.log(res),
      error: (err) => console.error(err)
    })
  }


}
