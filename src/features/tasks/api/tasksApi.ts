import { mockServer } from '../../../shared/mock/mockServer';

export type Task = { id: string; title: string; done: boolean };

// ── ПОРТ: контракт доступа к задачам (интерфейс) ──────────────
export interface TaskRepository {
  getTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task>;
  toggleTask(id: string): Promise<Task>;
  deleteTask(id: string): Promise<{ id: string }>;
}

// ── РЕАЛИЗАЦИЯ: обязана соответствовать контракту (TS проверит) ──
export const taskRepository: TaskRepository = {
  getTasks: () => mockServer.getTasks(),
  getTask: (id) => mockServer.getTask(id),
  toggleTask: (id) => mockServer.toggleTask(id),
  deleteTask: (id) => mockServer.deleteTask(id),
};

// export const tasksApi = {
//   getTasks: (): Promise<Task[]> => mockServer.getTasks(),
//   getTask: (id: string): Promise<Task> => mockServer.getTask(id),
//   toggleTask: (id: string) => mockServer.toggleTask(id),
//   deleteTask: (id: string) => mockServer.deleteTask(id),
// };
