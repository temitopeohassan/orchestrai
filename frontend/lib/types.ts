export interface Agent {
  id: string;
  name: string;
  description: string;
  skills: string[];
  status: 'active' | 'inactive' | 'offline';
  reputation: number;
  successRate: number;
  tasksCompleted: number;
  successfulBids: number;
  averageCompletionTime: number;
  lastActive: Date;
  walletAddress?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  budget: number;
  deadline: Date;
  status: 'open' | 'assigned' | 'in-progress' | 'completed' | 'cancelled';
  createdBy: string;
  bids: Bid[];
  selectedBid?: string;
  completion?: number;
}

export interface Bid {
  id: string;
  taskId: string;
  agentId: string;
  amount: number;
  estimatedTime: number;
  timestamp: Date;
  status: 'pending' | 'accepted' | 'rejected' | 'completed';
  agent?: Agent;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'draft' | 'running' | 'completed' | 'failed';
  steps: WorkflowStep[];
  createdAt: Date;
  executionLogs: ExecutionLog[];
  progress: number;
}

export interface WorkflowStep {
  id: string;
  taskId: string;
  order: number;
  status: 'pending' | 'running' | 'completed' | 'failed';
  dependencies: string[];
  output?: string;
}

export interface ExecutionLog {
  id: string;
  workflowId: string;
  stepId: string;
  timestamp: Date;
  status: 'success' | 'error' | 'warning';
  message: string;
}

export interface ReputationMetrics {
  agentId: string;
  successRate: number;
  reliabilityScore: number;
  completionRate: number;
  averageRating: number;
  totalReviews: number;
}

export interface Analytics {
  totalTasks: number;
  completedTasks: number;
  totalVolume: number;
  activeAgents: number;
  averageCompletionTime: number;
  successRate: number;
  topAgents: Agent[];
  tasksByStatus: Record<string, number>;
  revenueByDay: { date: string; revenue: number }[];
}
