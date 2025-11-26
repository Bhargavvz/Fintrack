import React from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  onClick?: () => void;
  gradient?: boolean;
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  children,
  className,
  padding = 'md',
  hover = false,
  onClick,
  gradient = false,
}) => {
  return (
    <div
      className={cn(
        'bg-white dark:bg-gray-800/50 rounded-2xl shadow-soft border border-gray-100 dark:border-gray-700/50 backdrop-blur-sm',
        paddingStyles[padding],
        hover && 'hover:shadow-soft-lg hover:border-emerald-200 dark:hover:border-emerald-800/50 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer',
        gradient && 'bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-800/50 dark:to-gray-900/50',
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};

// Card Header Component
interface CardHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export const CardHeader: React.FC<CardHeaderProps> = ({
  title,
  subtitle,
  action,
  className,
  icon,
}) => {
  return (
    <div className={cn('flex items-start justify-between mb-5', className)}>
      <div className="flex items-center gap-3">
        {icon && (
          <div className="p-2 bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-xl text-emerald-600 dark:text-emerald-400">
            {icon}
          </div>
        )}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action && <div>{action}</div>}
    </div>
  );
};

// Stat Card Component for KPIs
interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    type: 'increase' | 'decrease';
  };
  icon?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'gradient';
}

// SVG Icons for stat changes
const TrendUpIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);

const TrendDownIcon = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
  </svg>
);

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  icon,
  className,
  variant = 'default',
}) => {
  const isGradient = variant === 'gradient';
  
  return (
    <Card 
      className={cn(
        'relative overflow-hidden group',
        isGradient && 'bg-gradient-to-br from-emerald-500 to-teal-600 border-0',
        className
      )}
    >
      {/* Decorative background pattern */}
      <div className={cn(
        "absolute inset-0 opacity-5",
        isGradient ? "opacity-10" : "opacity-5"
      )}>
        <svg className="absolute right-0 top-0 h-32 w-32 -mr-8 -mt-8" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="80" fill="currentColor" className={isGradient ? "text-white" : "text-emerald-500"} />
        </svg>
      </div>
      
      <div className="relative flex items-start justify-between">
        <div className="flex-1">
          <p className={cn(
            "text-sm font-medium",
            isGradient ? "text-emerald-100" : "text-gray-500 dark:text-gray-400"
          )}>
            {title}
          </p>
          <p className={cn(
            "text-2xl lg:text-3xl font-bold mt-2 tracking-tight",
            isGradient ? "text-white" : "text-gray-900 dark:text-white"
          )}>
            {value}
          </p>
          {change && (
            <div className="flex items-center gap-1.5 mt-3">
              <span
                className={cn(
                  'inline-flex items-center gap-1 text-sm font-medium px-2 py-0.5 rounded-full',
                  change.type === 'increase'
                    ? isGradient 
                      ? 'bg-white/20 text-white' 
                      : 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                    : isGradient
                      ? 'bg-white/20 text-white'
                      : 'bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                )}
              >
                {change.type === 'increase' ? <TrendUpIcon /> : <TrendDownIcon />}
                {Math.abs(change.value)}%
              </span>
              <span className={cn(
                "text-xs",
                isGradient ? "text-emerald-100" : "text-gray-400 dark:text-gray-500"
              )}>
                vs last period
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className={cn(
            "p-3 rounded-xl transition-transform group-hover:scale-110",
            isGradient 
              ? "bg-white/20 text-white" 
              : "bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/30 dark:to-teal-900/30 text-emerald-600 dark:text-emerald-400"
          )}>
            {icon}
          </div>
        )}
      </div>
    </Card>
  );
};

// Glass Card variant
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className }) => {
  return (
    <div className={cn(
      'bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-gray-700/30 shadow-soft p-5',
      className
    )}>
      {children}
    </div>
  );
};
