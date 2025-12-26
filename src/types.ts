export type Project = {
  id: number;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjetcPriority;
  deadline: string;
  team: number;
  tasks: {
    completed: number;
    total: number;
  };
};

export type ApiResponse<T> = {
    data: T,
    success: boolean,
    error: string,
    status: number
}

export enum ProjetcPriority {
  High = "High", Medium = "Medium", Low = "Low"
}

export enum ProjectStatus  {
  InProgress = "In Progress",
  Planning = "Planning",
  Review = "Review"
}

export enum TeamStatus  {
  Active = "Active",
  Inactive = "Inactive"
}

export type Team = {
  id: number;
  name: string;
  role: string;
  email: string;
  initials: string;
  projects: number;
  status: TeamStatus;
  avatar: string; // CSS class like "bg-primary"
}