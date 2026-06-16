import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import StatCard from '../../components/StatCard';
import Loader from '../../components/Loader';
import { Users, Calendar, CheckCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const DoctorDashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['doctorDashboard'],
    queryFn: async () => {
      const res = await axiosInstance.get('/doctor/dashboard');
      return res.data;
    }
  });

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Doctor Dashboard</h2>
        <p className="text-slate-500">Welcome! Here is your daily overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard 
          title="Today's Appointments" 
          value={data?.todayAppointments} 
          icon={Calendar} 
          colorClass="bg-blue-100 text-blue-600" 
        />
        <StatCard 
          title="Upcoming Appointments" 
          value={data?.upcomingAppointments} 
          icon={Clock} 
          colorClass="bg-yellow-100 text-yellow-600" 
        />
        <StatCard 
          title="Completed Consultations" 
          value={data?.completedConsultations} 
          icon={CheckCircle} 
          colorClass="bg-green-100 text-green-600" 
        />
        <StatCard 
          title="Total Patients" 
          value={data?.totalPatients} 
          icon={Users} 
          colorClass="bg-purple-100 text-purple-600" 
        />
      </div>

      <div className="mt-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">Recent Appointments</h3>
          <Link to="/doctor/appointments" className="text-sm text-blue-600 hover:underline">View All</Link>
        </div>
        
        {data?.recentAppointments?.length === 0 ? (
          <div className="card text-center py-8 text-slate-500">
            No recent appointments found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data?.recentAppointments?.map((apt) => (
              <div key={apt._id} className="card hover:shadow-md transition-shadow relative">
                <div className="absolute top-4 right-4">
                  <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${
                    apt.status === 'completed' ? 'bg-green-100 text-green-700' :
                    apt.status === 'confirmed' ? 'bg-blue-100 text-blue-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {apt.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold text-xl">
                    {apt.patientId?.name?.charAt(0) || 'U'}
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{apt.patientId?.name || 'Unknown'}</h4>
                    <p className="text-xs text-slate-500">{apt.patientId?.phone}</p>
                  </div>
                </div>
                
                <div className="text-sm text-slate-600 mb-4 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p><span className="font-medium">Date:</span> {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                  <p><span className="font-medium">Time:</span> {apt.appointmentTime}</p>
                  <p className="truncate mt-1 text-xs"><span className="font-medium">Reason:</span> {apt.reasonForVisit}</p>
                </div>

                <div className="flex justify-between">
                  <Link to={`/doctor/patients/${apt.patientId?._id}`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    View History
                  </Link>
                  {apt.status === 'confirmed' && (
                    <Link to={`/doctor/prescriptions/create/${apt._id}?patientId=${apt.patientId?._id}`} className="text-green-600 hover:text-green-800 text-sm font-medium">
                      Consult
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
