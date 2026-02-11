export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  startDate: 'Today' | 'Tomorrow' | string;
  dueDate: 'Today' | 'Tomorrow' | string;
  isCompleted: boolean;
  createdAt: Date;
}

export interface Project {
  id: string;
  name: string;
  colorGradient: string;
  icon: string;
  createdAt: Date;
}

export interface AppState {
  projects: Project[];
  tasks: Task[];
  selectedProject: Project | null;
  isNewTaskModalOpen: boolean;
  newTaskDueDate: 'Today' | 'Tomorrow' | string;
  selectedProjectForTask: string | null;
}
