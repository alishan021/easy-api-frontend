import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IFlattenProjects, IProject, IResultAPI, IprojectsAndRL } from '../interface/interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Projects {

  private projects = [];
  private url = 'http://localhost:3000';

  http = inject(HttpClient);

  getAllProjects(): Observable<IResultAPI<IprojectsAndRL[]>> {
    return this.http.get<IResultAPI<IprojectsAndRL[]>>(`${this.url}/projects/`);
  }

  getAllProjectsFlat(): Observable<IResultAPI<IFlattenProjects[]>> {
    return this.http.get<IResultAPI<IFlattenProjects[]>>(`${this.url}/projects/flat`);
  }
  
  postProject(project: IProject) {
    console.log(project)
    return this.http.post(`${this.url}/projects`, project);
  }
}
