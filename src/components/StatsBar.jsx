function StatItem({ label, value, color }) {
  return (
    <div className={`flex flex-col items-center justify-center p-3 rounded-xl ${color}`}>
      <span className="text-2xl font-bold">{value}</span>
      <span className="text-xs mt-0.5 opacity-70 font-medium uppercase tracking-wide">{label}</span>
    </div>
  );
}

function StatsBar({ total, done, pending }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3">
      {/* Progress bar */}
      <div className="space-y-1">
        <div className="flex justify-between text-xs text-slate-500 font-medium">
          <span>Progress</span>
          <span>{percent}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2">
        <StatItem label="Total" value={total} color="bg-slate-50 text-slate-600" />
        <StatItem label="Done" value={done} color="bg-green-50 text-green-600" />
        <StatItem label="Pending" value={pending} color="bg-indigo-50 text-indigo-600" />
      </div>
    </div>
  );
}

export default StatsBar;
