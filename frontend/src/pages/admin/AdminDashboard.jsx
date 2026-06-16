import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import StatCard from '../../components/StatCard';
import { Users, Stethoscope, Calendar, Clock, Activity, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminDashboard'],
    queryFn: async () => {
      const res = await axiosInstance.get('/admin/dashboard');
      return res.data;
    }
  });

  if (isLoading) return <Loader />;

  const chartData = [
    { name: 'Pending', count: data.pendingAppointments, fill: '#f59e0b' },
    { name: 'Completed', count: data.completedAppointments, fill: '#10b981' },
    { name: 'Cancelled', count: data.cancelledAppointments, fill: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Admin Dashboard</h2>
        <p className="text-slate-500">Platform overview and statistics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="xl:col-span-2"><StatCard title="Total Patients" value={data.totalPatients} icon={Users} colorClass="bg-blue-100 text-blue-600" /></div>
        <div className="xl:col-span-2"><StatCard title="Total Doctors" value={data.totalDoctors} icon={Stethoscope} colorClass="bg-purple-100 text-purple-600" /></div>
        <div className="xl:col-span-2"><StatCard title="Total Appointments" value={data.totalAppointments} icon={Calendar} colorClass="bg-indigo-100 text-indigo-600" /></div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Appointment Status Overview</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">Recent Registrations</h3>
            <Link to="/admin/patients" className="text-sm text-blue-600 hover:underline">View All</Link>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-3">
            {data.recentRegistrations?.map((user) => (
              <div key={user._id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
                <div className="ml-auto">
                  <span className="text-[10px] uppercase font-bold px-2 py-1 bg-slate-200 text-slate-700 rounded-full">{user.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
