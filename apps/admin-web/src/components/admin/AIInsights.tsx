import React, { useState } from 'react';
import { Brain, TrendingUp, TrendingDown, ChevronRight, Zap } from 'lucide-react';

export const AIInsights: React.FC = () => {
  const [appliedInsights, setAppliedInsights] = useState<string[]>([]);

  const insights = [
    { 
      id: 'AI-01', 
      metric: 'Orders down 18% in Mahalingapura East', 
      trend: 'down',
      context: 'Compared to same time last week. Weather indicates light rain which usually boosts orders, but current performance is lagging.',
      suggestion: 'Run Weekend Rain Promotion (Flat ₹50 off)', 
      impact: 'Estimated +14% orders today',
      actionType: 'Create Promotion'
    },
    { 
      id: 'AI-02', 
      metric: 'High churn risk for 45 active riders', 
      trend: 'down',
      context: 'Rider earnings have dropped by 12% on average this week due to lower order volume and longer wait times at merchants.',
      suggestion: 'Activate Rider Peak Surge Bonus (+₹15/delivery)', 
      impact: 'Estimated 85% retention improvement',
      actionType: 'Enable Surge Pricing'
    },
    { 
      id: 'AI-03', 
      metric: 'Search volume for "Ice Cream" up 300%', 
      trend: 'up',
      context: 'Local temperature has crossed 32°C. 5 major ice cream parlors are currently marked offline or closed.',
      suggestion: 'Notify offline dessert merchants to open', 
      impact: 'Estimated ₹15,000 additional GMV',
      actionType: 'Send Broadcast'
    }
  ];

  const handleApply = (id: string) => {
    setAppliedInsights([...appliedInsights, id]);
  };

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Brain className="w-6 h-6 text-[#1B6B4F]" />
          AI Insights
        </h2>
        <p className="text-sm text-zinc-500">Automated analysis and actionable recommendations for platform growth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {insights.map(insight => {
          const isApplied = appliedInsights.includes(insight.id);
          return (
            <div key={insight.id} className={`bg-white dark:bg-black rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm flex flex-col transition-all ${isApplied ? 'opacity-60 grayscale' : 'hover:border-[#1B6B4F]'}`}>
              <div className="p-5 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${insight.trend === 'up' ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'}`}>
                    {insight.trend === 'up' ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                  </div>
                  {!isApplied && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full uppercase tracking-wider">
                      <Zap className="w-3 h-3" /> New
                    </span>
                  )}
                </div>
                
                <h3 className="font-bold text-zinc-900 dark:text-white text-lg mb-2 leading-tight">{insight.metric}</h3>
                <p className="text-sm text-zinc-500 mb-6">{insight.context}</p>
                
                <div className="bg-zinc-50 dark:bg-zinc-900/50 p-4 rounded-xl border border-zinc-100 dark:border-zinc-800">
                  <p className="text-xs font-bold text-zinc-400 uppercase mb-1">Suggested Action</p>
                  <p className="font-bold text-zinc-900 dark:text-white text-sm mb-2">{insight.suggestion}</p>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{insight.impact}</p>
                </div>
              </div>
              
              <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/30 mt-auto">
                {isApplied ? (
                  <div className="w-full py-2 text-center text-sm font-bold text-zinc-500">
                    Action Applied
                  </div>
                ) : (
                  <button 
                    onClick={() => handleApply(insight.id)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#1B6B4F] text-white rounded-xl text-sm font-bold shadow-sm hover:bg-[#15543e] transition-colors"
                  >
                    {insight.actionType} <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
