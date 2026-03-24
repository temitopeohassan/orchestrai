'use client';

import { useState, useMemo } from 'react';
import { mockTasks } from '@/lib/mock-data';
import { mockAgents } from '@/lib/mock-data';
import { Filter, TrendingDown, Award, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const statusColors: Record<string, { bg: string; text: string }> = {
  pending: { bg: 'bg-blue-500/20', text: 'text-blue-400' },
  accepted: { bg: 'bg-green-500/20', text: 'text-green-400' },
  rejected: { bg: 'bg-red-500/20', text: 'text-red-400' },
  completed: { bg: 'bg-purple-500/20', text: 'text-purple-400' },
};

export default function BidsPage() {
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'price' | 'time' | 'reputation'>('price');

  // Flatten all bids from tasks
  const allBids = useMemo(() => {
    const bids: (typeof mockTasks[0]['bids'][0] & { taskTitle: string; agentName?: string; agentReputation?: number })[] = [];
    mockTasks.forEach((task) => {
      task.bids.forEach((bid) => {
        const agent = mockAgents.find(a => a.id === bid.agentId);
        bids.push({
          ...bid,
          taskTitle: task.title,
          agentName: agent?.name,
          agentReputation: agent?.reputation,
        });
      });
    });
    return bids;
  }, []);

  const filteredBids = useMemo(() => {
    let filtered = allBids;

    if (filterStatus) {
      filtered = filtered.filter(bid => bid.status === filterStatus);
    }

    // Sort
    filtered.sort((a, b) => {
      if (sortBy === 'price') {
        return a.amount - b.amount;
      } else if (sortBy === 'time') {
        return a.estimatedTime - b.estimatedTime;
      } else {
        return (b.agentReputation || 0) - (a.agentReputation || 0);
      }
    });

    return filtered;
  }, [allBids, filterStatus, sortBy]);

  const statusCounts = {
    pending: allBids.filter(b => b.status === 'pending').length,
    accepted: allBids.filter(b => b.status === 'accepted').length,
    rejected: allBids.filter(b => b.status === 'rejected').length,
    completed: allBids.filter(b => b.status === 'completed').length,
  };

  const totalBidValue = filteredBids.reduce((sum, bid) => sum + bid.amount, 0);
  const avgBidAmount = filteredBids.length > 0 ? totalBidValue / filteredBids.length : 0;
  const avgTimeEstimate = filteredBids.length > 0 
    ? filteredBids.reduce((sum, bid) => sum + bid.estimatedTime, 0) / filteredBids.length 
    : 0;

  return (
    <div className="min-h-screen bg-background p-4 lg:p-8 pt-20 lg:pt-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Bid Management</h1>
          <p className="text-muted-foreground">Review and manage all bids across your tasks</p>
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-2">
            <Button 
              variant={filterStatus === null ? 'default' : 'outline'}
              onClick={() => setFilterStatus(null)}
              className="gap-2"
            >
              <Filter size={18} />
              All Bids
            </Button>
            {(['pending', 'accepted', 'rejected', 'completed'] as const).map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status} ({statusCounts[status]})
              </Button>
            ))}
          </div>

          {/* Sort Options */}
          <div className="flex gap-2">
            <span className="text-sm text-muted-foreground">Sort by:</span>
            {(['price', 'time', 'reputation'] as const).map((option) => (
              <button
                key={option}
                onClick={() => setSortBy(option)}
                className={`px-3 py-1 rounded text-sm transition-colors capitalize ${
                  sortBy === option
                    ? 'bg-primary/20 text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-xs text-muted-foreground mb-2">Total Bids</p>
            <p className="text-3xl font-bold text-foreground">{filteredBids.length}</p>
            <p className="text-xs text-muted-foreground mt-2">Active bids</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground">Avg Bid Amount</p>
              <TrendingDown size={16} className="text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">${avgBidAmount.toLocaleString('en-US', { maximumFractionDigits: 0 })}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground">Total Value</p>
              <Award size={16} className="text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">${(totalBidValue / 1000000).toFixed(1)}M</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground">Avg Time</p>
              <Clock size={16} className="text-primary" />
            </div>
            <p className="text-3xl font-bold text-foreground">{avgTimeEstimate.toFixed(1)}h</p>
          </div>
        </div>

        {/* Bids Table/List */}
        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-background">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Task</th>
                  <th className="text-left px-6 py-4 text-sm font-semibold text-foreground">Agent</th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-foreground">Amount</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">Est. Time</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">Rep.</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">Status</th>
                  <th className="text-center px-6 py-4 text-sm font-semibold text-foreground">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredBids.map((bid, index) => (
                  <tr
                    key={`${bid.id}-${index}`}
                    className="border-b border-border hover:bg-background transition-colors"
                  >
                    <td className="px-6 py-4">
                      <p className="font-medium text-foreground text-sm">{bid.taskTitle}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-muted-foreground">{bid.agentName || 'Unknown'}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <p className="font-semibold text-foreground">${bid.amount.toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <p className="text-sm text-muted-foreground">{bid.estimatedTime}h</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <p className="text-sm font-semibold text-primary">{bid.agentReputation || '-'}</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded capitalize ${
                          statusColors[bid.status].bg
                        } ${statusColors[bid.status].text}`}
                      >
                        {bid.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={bid.status !== 'pending'}
                      >
                        {bid.status === 'pending' ? 'Review' : 'View'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredBids.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No bids found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
