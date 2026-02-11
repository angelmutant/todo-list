import { create } from 'zustand';
import { Task, Project, AppState } from '@/types';

interface AppStore extends AppState {
  // Actions
  setProjects: (projects: Project[]) => void;
  setTasks: (tasks: Task[]) => void;
  setSelectedProject: (project: Project | null) => void;
  setIsNewTaskModalOpen: (open: boolean) => void;
  setNewTaskDueDate: (date: 'Today' | 'Tomorrow') => void;
  setSelectedProjectForTask: (projectId: string | null) => void;
  
  // Task actions
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTaskComplete: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  
  // Project actions
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (projectId: string, updates: Partial<Project>) => void;
  deleteProject: (projectId: string) => void;
  
  // Computed values
  getTasksByProject: (projectId: string) => Task[];
  getProjectProgress: (projectId: string) => { completed: number; total: number };
}

const initialProjects: Project[] = [
  {
    id: '1',
    name: 'Holidays in Norway',
    colorGradient: 'from-blue-500 to-purple-600',
    icon: '✈️',
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
  {
    id: '2',
    name: 'Daily Tasks',
    colorGradient: 'from-orange-500 to-pink-600',
    icon: '📅',
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
];

const initialTasks: Task[] = [
  {
    id: '1',
    projectId: '1',
    title: 'Purchase travel insurance',
    description: 'Get comprehensive travel insurance for the Norway trip',
    startDate: 'Today',
    dueDate: 'Today',
    isCompleted: false,
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
  {
    id: '2',
    projectId: '2',
    title: 'Create a presentation in Keynote',
    description: 'Prepare slides for the team meeting',
    startDate: 'Today',
    dueDate: 'Today',
    isCompleted: false,
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
  {
    id: '3',
    projectId: '2',
    title: 'Give feedback to the team',
    description: 'Review and provide feedback on project proposals',
    startDate: 'Today',
    dueDate: 'Today',
    isCompleted: false,
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
  {
    id: '4',
    projectId: '1',
    title: 'Book the return tickets',
    description: 'Book return flights from Norway',
    startDate: 'Today',
    dueDate: 'Today',
    isCompleted: true,
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
  {
    id: '5',
    projectId: '1',
    title: 'Check some guided tours',
    description: 'Research and book guided tours in Norway',
    startDate: 'Today',
    dueDate: 'Today',
    isCompleted: true,
    createdAt: new Date('2024-01-01T00:00:00.000Z'),
  },
];

export const useAppStore = create<AppStore>((set, get) => ({
  // Initial state
  projects: initialProjects,
  tasks: initialTasks,
  selectedProject: null,
  isNewTaskModalOpen: false,
  newTaskDueDate: 'Today',
  selectedProjectForTask: null,

  // Setters
  setProjects: (projects) => set({ projects }),
  setTasks: (tasks) => set({ tasks }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  setIsNewTaskModalOpen: (open) => set({ isNewTaskModalOpen: open }),
  setNewTaskDueDate: (date) => set({ newTaskDueDate: date }),
  setSelectedProjectForTask: (projectId) => set({ selectedProjectForTask: projectId }),

  // Task actions
  addTask: (taskData) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date(),
      startDate: taskData.startDate || 'Today',
    };
    set((state) => ({ tasks: [...state.tasks, newTask] }));
  },

  toggleTaskComplete: (taskId) => {
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      ),
    }));
  },

  deleteTask: (taskId) => {
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== taskId),
    }));
  },

  // Project actions
  addProject: (projectData) => {
    const newProject: Project = {
      ...projectData,
      id: Date.now().toString(),
      createdAt: new Date(),
    };
    set((state) => ({ projects: [...state.projects, newProject] }));
  },

  updateProject: (projectId, updates) => {
    set((state) => ({
      projects: state.projects.map((project) =>
        project.id === projectId ? { ...project, ...updates } : project
      ),
    }));
  },

  deleteProject: (projectId) => {
    set((state) => ({
      projects: state.projects.filter((project) => project.id !== projectId),
      tasks: state.tasks.filter((task) => task.projectId !== projectId),
    }));
  },

  // Computed values
  getTasksByProject: (projectId) => {
    return get().tasks.filter((task) => task.projectId === projectId);
  },

  getProjectProgress: (projectId) => {
    const projectTasks = get().getTasksByProject(projectId);
    const completed = projectTasks.filter((task) => task.isCompleted).length;
    return { completed, total: projectTasks.length };
  },
}));
