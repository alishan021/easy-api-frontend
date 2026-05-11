import { Component, inject, OnInit, signal, output } from '@angular/core';
import { Projects as ProjectService } from '../../serv/projects';
import { IResultAPI, IprojectsAndRL } from '../../interface/interfaces';
import { LucideSquarePen, LucideCopy, LucideTrash } from '@lucide/angular';

@Component({
  selector: 'app-projects',
  imports: [ LucideSquarePen, LucideCopy, LucideTrash],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {

  projectsServ = inject(ProjectService);
  projects = signal<IprojectsAndRL[]>([]);

  closeProjectForm = output<boolean>();

  ngOnInit(): void {
    this.projectsServ.getAllProjects().subscribe({
      next: (res: IResultAPI<IprojectsAndRL[]>) => {
        console.log(res.data);
        this.projects.set(res.data);
      },
      error: (err) => console.log(err)
    })
  }

  closeProjectFormEvent(value: boolean) {
    console.log('close' + value)
    this.closeProjectForm.emit(value);
  }

}
