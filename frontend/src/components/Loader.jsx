import React from 'react';
import { Activity } from 'lucide-react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center h-64">
      <Activity className="w-10 h-10 text-blue-600 animate-pulse mb-4" />
      <p className="text-slate-500 font-medium">Loading data...</p>
    </div>
  );
};

export default Loader;
