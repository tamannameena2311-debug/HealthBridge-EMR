import React from 'react';

const StatCard = ({ title, value, icon: Icon, colorClass, trend }) => {
  return (
    <div className="card flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
        {trend && (
          <p className="text-xs text-slate-400 mt-2">
            <span className={trend > 0 ? 'text-green-500 font-medium' : 'text-red-500 font-medium'}>
              {trend > 0 ? '+' : ''}{trend}%
            </span> from last month
          </p>
        )}
      </div>
      <div className={`p-4 rounded-xl ${colorClass}`}>
        <Icon className="w-8 h-8" />
      </div>
    </div>
  );
};

export default StatCard;
