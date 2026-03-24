
export type TaskStatus =
  | "pending"
  | "open"
  | "assigned"
  | "in_progress"
  | "completed"
  | "failed";

export interface Task {
  id: string;
  workflowId: string;
  action: string;
  dependencies: string[];
  status: TaskStatus;
  assignedAgent?: string;
  result?: any;
  retryCount: number;
  maxRetries: number;
}
