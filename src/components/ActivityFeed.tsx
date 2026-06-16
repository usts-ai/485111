import { motion } from 'framer-motion';
import { activities } from '../data/mockData';

const typeIcons: Record<string, { color: string; symbol: string }> = {
  success: { color: 'bg-emerald-500/20 text-emerald-400', symbol: '✓' },
  payment: { color: 'bg-[#007BFF]/20 text-[#007BFF]', symbol: '€' },
  warning: { color: 'bg-amber-500/20 text-amber-400', symbol: '!' },
  migration: { color: 'bg-[#7B1FA2]/20 text-[#7B1FA2]', symbol: '↻' },
  report: { color: 'bg-[#40E0D0]/20 text-[#40E0D0]', symbol: '◆' },
};

export default function ActivityFeed() {
  return (
    <div className="space-y-3">
      {activities.map((activity, index) => {
        const icon = typeIcons[activity.type] || typeIcons.report;
        return (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}
            className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/5 p-4 transition-colors"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${icon.color}`}
            >
              {icon.symbol}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-white">{activity.action}</p>
              <p className="truncate text-xs text-slate-400">{activity.detail}</p>
            </div>
            <span className="shrink-0 text-xs text-slate-500">{activity.time}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
