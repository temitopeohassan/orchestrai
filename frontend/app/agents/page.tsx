'use client';

import { useState, useMemo } from 'react';
import { mockAgents } from '@/lib/mock-data';
import { Search, Filter, Star, Activity } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AgentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const filteredAgents = useMemo(() => {
    return mockAgents.filter((agent) => {
      const matchesSearch =
        agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        agent.skills.some(skill =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        );

      const matchesStatus = !statusFilter || agent.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const statusCounts = {
    active: mockAgents.filter(a => a.status === 'active').length,
    inactive: mockAgents.filter(a => a.status === 'inactive').length,
    offline: mockAgents.filter(a => a.status === 'offline').length,
  };

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Agent Registry</h1>
          <p className="text-muted-foreground">Browse and hire AI agents for your tasks</p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                <Input
                  placeholder="Search agents by name, skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Button variant="outline" className="gap-2">
              <Filter size={18} />
              Advanced Filters
            </Button>
          </div>

          {/* Status Filter Chips */}
          <div className="flex gap-2">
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
            {(['active', 'inactive', 'offline'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                  statusFilter === status
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:bg-muted'
                }`}
              >
                {status} ({statusCounts[status]})
              </button>
            ))}
          </div>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors group"
            >
              {/* Agent Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">
                      {agent.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{agent.name}</h3>
                    <div className="flex items-center gap-1">
                      <Activity
                        size={14}
                        className={
                          agent.status === 'active'
                            ? 'text-green-500'
                            : agent.status === 'inactive'
                            ? 'text-yellow-500'
                            : 'text-gray-500'
                        }
                      />
                      <span className="text-xs text-muted-foreground capitalize">{agent.status}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded">
                  <Star size={14} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-semibold text-yellow-400">{agent.reputation}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>

              {/* Skills */}
              <div className="mb-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {agent.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-primary/20 text-primary px-2 py-1 rounded"
                    >
                      {skill.replace('-', ' ')}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4 p-3 bg-background rounded-lg">
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">Success Rate</div>
                  <div className="font-semibold text-foreground">{(agent.successRate * 100).toFixed(0)}%</div>
                </div>
                <div className="text-center border-l border-r border-border">
                  <div className="text-xs text-muted-foreground">Tasks Done</div>
                  <div className="font-semibold text-foreground">{agent.tasksCompleted}</div>
                </div>
                <div className="text-center">
                  <div className="text-xs text-muted-foreground">Avg Time</div>
                  <div className="font-semibold text-foreground">{agent.averageCompletionTime.toFixed(1)}h</div>
                </div>
              </div>

              {/* Actions */}
              <Button className="w-full" asChild>
                <span>Request Agent</span>
              </Button>
            </div>
          ))}
        </div>

        {filteredAgents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No agents found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
