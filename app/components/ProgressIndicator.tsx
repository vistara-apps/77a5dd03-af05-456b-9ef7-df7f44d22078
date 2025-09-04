'use client';

interface ProgressIndicatorProps {
  variant?: 'spinner' | 'progressDonut';
  progress?: number;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export function ProgressIndicator({
  variant = 'spinner',
  progress = 0,
  size = 'md',
  label
}: ProgressIndicatorProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  if (variant === 'progressDonut') {
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
      <div className="flex flex-col items-center space-y-2">
        <div className={`relative ${sizeClasses[size]}`}>
          <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
            {/* Background circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              className="text-gray-200"
            />
            {/* Progress circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="text-accent transition-all duration-300"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-medium text-textPrimary">
              {Math.round(progress)}%
            </span>
          </div>
        </div>
        {label && (
          <p className="text-sm text-textSecondary text-center">{label}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-2">
      <div className={`animate-spin rounded-full border-b-2 border-accent ${sizeClasses[size]}`}></div>
      {label && (
        <p className="text-sm text-textSecondary text-center">{label}</p>
      )}
    </div>
  );
}
