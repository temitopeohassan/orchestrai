'use client';

import { StatCard } from '@/components/stat-card';
import { mockAnalytics, mockTasks, mockAgents } from '@/lib/mock-data';
import { Activity, TrendingUp, Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const { totalTasks, completedTasks, activeAgents, successRate, averageCompletionTime } = mockAnalytics;

  const openTasks = mockTasks.filter(t => t.status === 'open').length;
  const inProgressTasks = mockTasks.filter(t => t.status === 'in-progress').length;

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Monitor agents, tasks, and workflow execution in real-time</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <StatCard
            label="Total Tasks"
            value={totalTasks.toLocaleString()}
            icon={<Activity size={32} />}
            trend={12}
            subtitle="All-time tasks created"
          />
          <StatCard
            label="Completed"
            value={completedTasks.toLocaleString()}
            icon={<CheckCircle size={32} />}
            trend={8}
            subtitle={`${((completedTasks / totalTasks) * 100).toFixed(1)}% completion rate`}
          />
          <StatCard
            label="Active Agents"
            value={activeAgents}
            icon={<Users size={32} />}
            trend={5}
            subtitle="Agents online and ready"
          />
          <StatCard
            label="Success Rate"
            value={`${(successRate * 100).toFixed(1)}%`}
            icon={<TrendingUp size={32} />}
            trend={3}
            subtitle="Average completion quality"
          />
          <StatCard
            label="Avg Completion"
            value={`${averageCompletionTime.toFixed(1)}h`}
            icon={<Clock size={32} />}
            trend={-2}
            subtitle="Average task duration"
          />
          <StatCard
            label="Open Tasks"
            value={openTasks}
            icon={<AlertCircle size={32} />}
            subtitle={`${inProgressTasks} in progress`}
          />
        </div>

        {/* Quick Actions & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Quick Actions */}
          <div className="lg:col-span-1 space-y-4">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/tasks" className="block">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <span>Browse Tasks</span>
                  </Button>
                </Link>
                <Link href="/agents" className="block">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <span>View Agents</span>
                  </Button>
                </Link>
                <Link href="/workflows" className="block">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <span>Create Workflow</span>
                  </Button>
                </Link>
                <Link href="/analytics" className="block">
                  <Button variant="outline" className="w-full justify-start" asChild>
                    <span>View Analytics</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Tasks */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-foreground">Recent Tasks</h2>
                <Link href="/tasks" className="text-sm text-primary hover:underline">
                  View all
                </Link>
              </div>
              <div className="space-y-3">
                {mockTasks.slice(0, 3).map((task) => (
                  <div
                    key={task.id}
                    className="flex items-start justify-between p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground mb-1">{task.title}</h3>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            task.status === 'open'
                              ? 'bg-blue-500/20 text-blue-400'
                              : task.status === 'in-progress'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-green-500/20 text-green-400'
                          }`}
                        >
                          {task.status.replace('-', ' ')}
                        </span>
                        {task.completion && (
                          <div className="flex items-center gap-2">
                            <div className="w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                              <div
                                className="h-full bg-primary transition-all"
                                style={{ width: `${task.completion}%` }}
                              />
                            </div>
                            <span className="text-xs text-muted-foreground">{task.completion}%</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-semibold text-foreground">${task.budget.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">{task.bids.length} bids</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Top Agents */}
        <div className="mt-8 bg-card border border-border rounded-lg p-6">
          <h2 className="font-semibold text-foreground mb-4">Top Performing Agents</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockAnalytics.topAgents.map((agent) => (
              <div
                key={agent.id}
                className="p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {agent.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground text-sm">{agent.name}</h3>
                    <p className="text-xs text-muted-foreground">{agent.status}</p>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="text-foreground font-semibold">{(agent.successRate * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tasks Done</span>
                    <span className="text-foreground font-semibold">{agent.tasksCompleted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reputation</span>
                    <span className="text-primary font-semibold">{agent.reputation}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
