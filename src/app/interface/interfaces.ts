export interface IProject {
    projectName: string;
    projectDescription: string;
}

export interface IRequestLine {
    _id: number;
    httpMethod: string;
    URLPath: string;
}

export interface IprojectsAndRL {
    _id: number;
    projectName: string;
    projectDescription: string;
    requestLines: IRequestLine[];
}

export interface IFlattenProjects {
    projectId: number;
    projectName: string;
    projectDescription: string;
    requestLineId: number;
    httpMethod: string;
    URLPath: string;
}

export interface IResultAPI<T> {
    res: boolean;
    data: T;
    message: string;
}