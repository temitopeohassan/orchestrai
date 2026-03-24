import { ReactNode } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: ReactNode;
  trend?: number;
  subtitle?: string;
}

export function StatCard({ label, value, icon, trend, subtitle }: StatCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground mb-2">{label}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            {trend !== undefined && (
              <div
                className={`flex items-center gap-1 text-xs font-semibold ${
                  trend >= 0 ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {trend >= 0 ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
                {Math.abs(trend)}%
              </div>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="text-primary opacity-20">{icon}</div>
        )}
      </div>
    </div>
  );
}
