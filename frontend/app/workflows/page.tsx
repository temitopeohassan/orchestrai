'use client';

import { mockWorkflows, mockTasks } from '@/lib/mock-data';
import { CheckCircle, AlertCircle, Clock, Play, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

const statusColors: Record<string, { bg: string; text: string; icon: any }> = {
  draft: { bg: 'bg-gray-500/20', text: 'text-gray-400', icon: AlertCircle },
  running: { bg: 'bg-blue-500/20', text: 'text-blue-400', icon: Clock },
  completed: { bg: 'bg-green-500/20', text: 'text-green-400', icon: CheckCircle },
  failed: { bg: 'bg-red-500/20', text: 'text-red-400', icon: AlertCircle },
};

export default function WorkflowsPage() {
  return (
    <div className="min-h-screen bg-background p-4 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Workflows</h1>
            <p className="text-muted-foreground">Create and monitor multi-step task orchestration</p>
          </div>
          <Button className="gap-2">
            <Plus size={18} />
            New Workflow
          </Button>
        </div>

        {/* Workflows Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mockWorkflows.map((workflow) => {
            const StatusIcon = statusColors[workflow.status].icon;

            return (
              <div
                key={workflow.id}
                className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">{workflow.name}</h3>
                    <p className="text-sm text-muted-foreground">{workflow.description}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ml-2 ${
                      statusColors[workflow.status].bg
                    } ${statusColors[workflow.status].text}`}
                  >
                    {workflow.status}
                  </span>
                </div>

                {/* Progress */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-muted-foreground">Progress</span>
                    <span className="text-xs font-semibold text-foreground">{workflow.progress}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${workflow.progress}%` }}
                    />
                  </div>
                </div>

                {/* Steps */}
                <div className="mb-6 space-y-3">
                  <h4 className="text-sm font-semibold text-foreground">Steps</h4>
                  {workflow.steps.map((step, index) => {
                    const task = mockTasks.find(t => t.id === step.taskId);
                    const stepStatusColors: Record<string, string> = {
                      pending: 'bg-gray-500/20 text-gray-400',
                      running: 'bg-blue-500/20 text-blue-400',
                      completed: 'bg-green-500/20 text-green-400',
                      failed: 'bg-red-500/20 text-red-400',
                    };

                    return (
                      <div key={step.id} className="flex items-start gap-3 p-3 bg-background rounded-lg border border-border">
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/20 text-primary text-xs font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">{task?.title || 'Unknown Task'}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className={`text-xs px-2 py-0.5 rounded capitalize ${stepStatusColors[step.status]}`}
                            >
                              {step.status}
                            </span>
                            {step.dependencies.length > 0 && (
                              <span className="text-xs text-muted-foreground">
                                Depends on: {step.dependencies.length} step{step.dependencies.length !== 1 ? 's' : ''}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-4 mb-6 p-3 bg-background rounded-lg border border-border">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Created</p>
                    <p className="text-sm font-medium text-foreground">
                      {workflow.createdAt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Steps</p>
                    <p className="text-sm font-medium text-foreground">{workflow.steps.length}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  {workflow.status === 'draft' ? (
                    <>
                      <Button className="flex-1 gap-2">
                        <Play size={16} />
                        Start
                      </Button>
                      <Button variant="outline" className="flex-1">
                        Edit
                      </Button>
                    </>
                  ) : (
                    <Button variant="outline" className="w-full">
                      View Details
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {mockWorkflows.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-block p-3 bg-primary/20 rounded-lg mb-4">
              <Clock size={32} className="text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No workflows yet</h3>
            <p className="text-muted-foreground mb-6">Create your first workflow to orchestrate multi-step tasks</p>
            <Button className="gap-2">
              <Plus size={18} />
              Create Workflow
            </Button>
          </div>
        )}

        {/* Execution Logs */}
        {mockWorkflows.some(w => w.executionLogs.length > 0) && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground mb-6">Recent Execution Logs</h2>
            <div className="bg-card border border-border rounded-lg divide-y divide-border max-h-96 overflow-y-auto">
              {mockWorkflows
                .flatMap(w => w.executionLogs.map(log => ({ ...log, workflowId: w.id })))
                .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
                .slice(0, 20)
                .map((log) => {
                  const statusLogColors: Record<string, string> = {
                    success: 'bg-green-500/20 text-green-400',
                    error: 'bg-red-500/20 text-red-400',
                    warning: 'bg-yellow-500/20 text-yellow-400',
                  };

                  return (
                    <div key={log.id} className="p-4 hover:bg-background transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs px-2 py-0.5 rounded capitalize ${statusLogColors[log.status]}`}
                          >
                            {log.status}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            Step {log.stepId.replace('step-', '')}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {log.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm text-foreground">{log.message}</p>
                    </div>
                  );
                })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
