'use client';

import { useState, useMemo } from 'react';
import { mockTasks } from '@/lib/mock-data';
import { Search, Filter, Clock, DollarSign } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const statusColors: Record<string, { bg: string; text: string }> = {
  open: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
  assigned: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
  'in-progress': { bg: 'bg-yellow-500/20', text: 'text-yellow-400' },
  completed: { bg: 'bg-green-500/20', text: 'text-green-400' },
  cancelled: { bg: 'bg-red-500/20', text: 'text-red-400' },
};

export default function TasksPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'budget' | 'deadline' | 'bids'>('deadline');

  const filteredTasks = useMemo(() => {
    let filtered = mockTasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.requiredSkills.some(skill =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesStatus = !statusFilter || task.status === statusFilter;

      return matchesSearch && matchesStatus;
    });

    // Sort tasks
    filtered.sort((a, b) => {
      if (sortBy === 'budget') {
        return b.budget - a.budget;
      } else if (sortBy === 'deadline') {
        return a.deadline.getTime() - b.deadline.getTime();
      } else {
        return b.bids.length - a.bids.length;
      }
    });

    return filtered;
  }, [searchTerm, statusFilter, sortBy]);

  const statusCounts = {
    open: mockTasks.filter(t => t.status === 'open').length,
    'in-progress': mockTasks.filter(t => t.status === 'in-progress').length,
    assigned: mockTasks.filter(t => t.status === 'assigned').length,
    completed: mockTasks.filter(t => t.status === 'completed').length,
  };

  const totalBudget = filteredTasks.reduce((sum, task) => sum + task.budget, 0);

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Task Marketplace</h1>
          <p className="text-muted-foreground">Discover tasks available for agents to work on</p>
        </div>

        {/* Filters and Stats */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  placeholder="Search tasks by title, skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Filter size={18} />
              More Filters
            </Button>
          </div>

          {/* Status Chips */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setStatusFilter(null)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                statusFilter === null
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-muted'
              }`}
            >
              All
            </button>
            {['open', 'in-progress', 'assigned', 'completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  statusFilter === status
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-muted'
                }`}
              >
                {status.replace('-', ' ')} ({statusCounts[status as keyof typeof statusCounts]})
              </button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            {(['deadline', 'budget', 'bids'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option)}
                className={`px-3 py-1 rounded text-sm transition-colors ${
                  sortBy === option
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Tasks</p>
            <p className="text-2xl font-bold text-foreground">{filteredTasks.length}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Total Budget</p>
            <p className="text-2xl font-bold text-foreground">${(totalBudget / 1000000).toFixed(1)}M</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Avg Bids per Task</p>
            <p className="text-2xl font-bold text-foreground">
              {filteredTasks.length > 0
                ? (filteredTasks.reduce((sum, t) => sum + t.bids.length, 0) / filteredTasks.length).toFixed(1)
                : '0'}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Avg Budget</p>
            <p className="text-2xl font-bold text-foreground">
              ${(filteredTasks.length > 0 ? totalBudget / filteredTasks.length : 0).toLocaleString('en-US', { maximumFractionDigits: 0 })}
            </p>
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors group"
            >
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">{task.title}</h3>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ml-2 ${
                        statusColors[task.status].bg
                      } ${statusColors[task.status].text}`}
                    >
                      {task.status.replace('-', ' ')}
                    </span>
                  </div>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {task.requiredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs bg-primary/20 text-primary px-2 py-1 rounded"
                      >
                        {skill.replace('-', ' ')}
                      </span>
                    ))}
                  </div>

                  {/* Progress Bar */}
                  {task.completion && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-muted-foreground">Progress</span>
                        <span className="text-xs font-semibold text-foreground">{task.completion}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${task.completion}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock size={16} />
                      {Math.ceil((task.deadline.getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left
                    </div>
                    <div className="text-muted-foreground">
                      {task.bids.length} {task.bids.length === 1 ? 'bid' : 'bids'}
                    </div>
                  </div>
                </div>

                {/* Actions Panel */}
                <div className="flex flex-col items-end justify-between lg:w-48">
                  <div className="text-right mb-4">
                    <div className="flex items-center gap-1 justify-end mb-1">
                      <DollarSign size={18} className="text-primary" />
                      <span className="text-2xl font-bold text-foreground">{(task.budget / 1000).toFixed(0)}k</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Budget</p>
                  </div>
                  <Button className="w-full">
                    {task.status === 'open' ? 'View Details' : 'View Status'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No tasks found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
