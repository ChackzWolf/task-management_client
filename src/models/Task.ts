export interface Task {
    _id?: string;
    title: string;
    description: string;
    status: TaskStatus;
    createdAt: Date;
    userId: string;
  }
  
  export enum TaskStatus {
    TODO = 'TODO',
    IN_PROGRESS = 'IN_PROGRESS',
    COMPLETED = 'COMPLETED'
  }
  

  
  export interface TaskStats {
    total: number;
    completed: number;
    overdue: number;
    byPriority: {
      low: number;
      medium: number;
      high: number;
    };
    byStatus: {
      todo: number;
      inProgress: number;
      completed: number;
    };
  }