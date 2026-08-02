import React from 'react';
import { ChevronRight } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  onViewAll?: () => void;
  icon?: React.ElementType;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  onViewAll,
  icon: Icon,
}) => {
  return (
    <div className="flex items-end justify-between mb-3 px-4 max-w-7xl mx-auto">
      <div>
        <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          {Icon && <Icon className="w-5 h-5 text-emerald-500" />}
          <span>{title}</span>
        </h2>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {subtitle}
          </p>
        )}
      </div>

      {onViewAll && (
        <button
          onClick={onViewAll}
          className="text-xs font-bold text-[#1B6B4F] dark:text-emerald-400 hover:underline flex items-center gap-0.5 shrink-0"
        >
          <span>View All</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
