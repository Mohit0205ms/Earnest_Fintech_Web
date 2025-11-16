export interface User {
  id: string;
  email: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
  message: string;
}

export interface Tokens {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface PaginationData {
  total: number;
  page: number;
  pages: number;
  limit: number;
}

export interface TasksResponse {
  tasks: Task[];
  pagination: PaginationData;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
}

export interface TaskFilters {
  status?: 'completed' | 'pending';
  search?: string;
  page?: number;
  limit?: number;
}

export interface CreateTaskData {
  title: string;
  description?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  completed?: boolean;
}
