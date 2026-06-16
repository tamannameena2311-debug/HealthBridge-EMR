import React from 'react';
import AdminDashboard from './AdminDashboard';

const Analytics = () => {
  // We can reuse the AdminDashboard for Analytics as per requirements 
  // or build a more extensive one, but for now we'll just render AdminDashboard.
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Detailed Analytics</h2>
        <p className="text-slate-500">In-depth view of clinic performance.</p>
      </div>
      <AdminDashboard />
    </div>
  );
};

export default Analytics;
