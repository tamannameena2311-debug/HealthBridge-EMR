import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';
import { Calendar, FileText, Activity, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const PatientDashboard = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['patientDashboard'],
    queryFn: async () => {
      const res = await axiosInstance.get('/patient/dashboard');
      return res.data;
    }
  });

  if (isLoading) return <Loader />;
  if (error) return <div className="text-red-500">Error loading dashboard</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">My Dashboard</h2>
          <p className="text-slate-500">Welcome back! Here's an overview of your health records.</p>
        </div>
        <Link to="/patient/book-appointment" className="btn-primary flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          Book Appointment
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Upcoming Appointments" 
          value={data.upcomingAppointments.length} 
          icon={Calendar} 
          colorClass="bg-blue-100 text-blue-600" 
        />
        <StatCard 
          title="Total Appointments" 
          value={data.totalAppointments} 
          icon={Clock} 
          colorClass="bg-indigo-100 text-indigo-600" 
        />
        <StatCard 
          title="Recent Prescriptions" 
          value={data.recentPrescriptions.length} 
          icon={FileText} 
          colorClass="bg-green-100 text-green-600" 
        />
        <StatCard 
          title="Lab Reports" 
          value={data.recentLabReports.length} 
          icon={Activity} 
          colorClass="bg-purple-100 text-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">Upcoming Appointments</h3>
            <Link to="/patient/appointments" className="text-sm text-blue-600 hover:underline">View All</Link>
          </div>
          {data.upcomingAppointments.length === 0 ? (
            <p className="text-slate-500 py-4 text-center">No upcoming appointments.</p>
          ) : (
            <ul className="space-y-4">
              {data.upcomingAppointments.map((apt) => (
                <li key={apt._id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="bg-white p-3 rounded-full shadow-sm">
                    <Calendar className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Dr. {apt.doctorId?.name}</p>
                    <p className="text-sm text-slate-500">
                      {new Date(apt.appointmentDate).toLocaleDateString()} at {apt.appointmentTime}
                    </p>
                  </div>
                  <div className="ml-auto">
                    <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full capitalize">
                      {apt.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-slate-800">Recent Prescriptions</h3>
            <Link to="/patient/prescriptions" className="text-sm text-blue-600 hover:underline">View All</Link>
          </div>
          {data.recentPrescriptions.length === 0 ? (
            <p className="text-slate-500 py-4 text-center">No recent prescriptions.</p>
          ) : (
            <ul className="space-y-4">
              {data.recentPrescriptions.map((rx) => (
                <li key={rx._id} className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <div className="bg-white p-3 rounded-full shadow-sm">
                    <FileText className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Dr. {rx.doctorId?.name}</p>
                    <p className="text-sm text-slate-500">
                      Diagnosis: <span className="font-medium text-slate-700">{rx.diagnosis}</span>
                    </p>
                  </div>
                  <div className="ml-auto text-sm text-slate-400">
                    {new Date(rx.createdAt).toLocaleDateString()}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
