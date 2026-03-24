'use client';

import { mockAnalytics } from '@/lib/mock-data';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { StatCard } from '@/components/stat-card';
import { TrendingUp, Users, Activity, Zap } from 'lucide-react';

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

export default function AnalyticsPage() {
  const { totalTasks, completedTasks, totalVolume, activeAgents, successRate, revenueByDay, tasksByStatus, topAgents } = mockAnalytics;

  const chartData = revenueByDay.map((item) => ({
    ...item,
    displayRevenue: item.revenue / 1000000, // Convert to millions
  }));

  const taskStatusData = [
    { name: 'Open', value: tasksByStatus.open, fill: COLORS[0] },
    { name: 'Assigned', value: tasksByStatus.assigned, fill: COLORS[1] },
    { name: 'In Progress', value: tasksByStatus['in-progress'], fill: COLORS[2] },
    { name: 'Completed', value: tasksByStatus.completed, fill: COLORS[3] },
  ];

  const completionRate = ((completedTasks / totalTasks) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
          <p className="text-muted-foreground">Platform performance and metrics overview</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Tasks"
            value={totalTasks.toLocaleString()}
            icon={<Activity size={32} />}
            trend={15}
          />
          <StatCard
            label="Completion Rate"
            value={`${completionRate}%`}
            icon={<TrendingUp size={32} />}
            trend={8}
          />
          <StatCard
            label="Active Agents"
            value={activeAgents}
            icon={<Users size={32} />}
            trend={12}
          />
          <StatCard
            label="Success Rate"
            value={`${(successRate * 100).toFixed(1)}%`}
            icon={<Zap size={32} />}
            trend={3}
          />
        </div>

        {/* Revenue Chart */}
        <div className="bg-card border border-border rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-foreground mb-4">Revenue Trend (Last 30 Days)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
                label={{ value: 'Revenue ($M)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
                cursor={{ stroke: 'hsl(var(--primary))' }}
                formatter={(value) => `$${value.toFixed(2)}M`}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="displayRevenue"
                stroke="hsl(var(--primary))"
                dot={false}
                name="Revenue"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Task Status Distribution */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Task Status Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={taskStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, percent }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {taskStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Task Status Breakdown */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Status Breakdown</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={taskStatusData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="value" fill="hsl(var(--primary))" name="Count" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Summary Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Platform Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total Volume</span>
                <span className="font-semibold text-foreground">${(totalVolume / 1000000).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Completed Tasks</span>
                <span className="font-semibold text-foreground">{completedTasks.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Success Rate</span>
                <span className="font-semibold text-primary">{(successRate * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Task Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Completion Time</span>
                <span className="font-semibold text-foreground">3.2 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Open Tasks</span>
                <span className="font-semibold text-foreground">{tasksByStatus.open}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Bid Count</span>
                <span className="font-semibold text-foreground">4.2</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h3 className="font-semibold text-foreground mb-4">Agent Metrics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Active Agents</span>
                <span className="font-semibold text-foreground">{activeAgents}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Reputation</span>
                <span className="font-semibold text-primary">94</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Top Agent Success</span>
                <span className="font-semibold text-foreground">98%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Top Agents Table */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Top Performing Agents</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left px-4 py-3 text-sm font-semibold text-foreground">Agent</th>
                  <th className="text-center px-4 py-3 text-sm font-semibold text-foreground">Status</th>
                  <th className="text-center px-4 py-3 text-sm font-semibold text-foreground">Success Rate</th>
                  <th className="text-center px-4 py-3 text-sm font-semibold text-foreground">Tasks</th>
                  <th className="text-center px-4 py-3 text-sm font-semibold text-foreground">Reputation</th>
                </tr>
              </thead>
              <tbody>
                {topAgents.map((agent) => (
                  <tr key={agent.id} className="border-b border-border hover:bg-background transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                          <span className="text-xs font-semibold text-primary">
                            {agent.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium text-foreground">{agent.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded capitalize ${
                          agent.status === 'active'
                            ? 'bg-green-500/20 text-green-400'
                            : 'bg-gray-500/20 text-gray-400'
                        }`}
                      >
                        {agent.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="font-semibold text-foreground">{(agent.successRate * 100).toFixed(0)}%</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="font-semibold text-foreground">{agent.tasksCompleted}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="font-semibold text-primary">{agent.reputation}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
