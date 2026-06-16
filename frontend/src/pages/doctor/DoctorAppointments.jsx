import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const DoctorAppointments = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('all'); // all, today

  const { data: allAppointments, isLoading: loadingAll } = useQuery({
    queryKey: ['doctorAppointments'],
    queryFn: async () => {
      const res = await axiosInstance.get('/doctor/appointments');
      return res.data;
    }
  });

  const { data: todayAppointments, isLoading: loadingToday } = useQuery({
    queryKey: ['doctorTodayAppointments'],
    queryFn: async () => {
      const res = await axiosInstance.get('/doctor/appointments/today');
      return res.data;
    }
  });

  const completeMutation = useMutation({
    mutationFn: (id) => axiosInstance.put(`/doctor/appointments/${id}/complete`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['doctorAppointments'] });
      queryClient.invalidateQueries({ queryKey: ['doctorTodayAppointments'] });
      toast.success('Appointment marked as completed');
    }
  });

  const appointments = filter === 'today' ? todayAppointments : allAppointments;
  const isLoading = filter === 'today' ? loadingToday : loadingAll;

  const columns = [
    { header: 'Patient Name', accessor: 'patientId', cell: (row) => <span className="font-semibold">{row.patientId?.name}</span> },
    { header: 'Gender', cell: (row) => <span className="capitalize">{row.patientId?.gender || '-'}</span> },
    { header: 'Date', cell: (row) => new Date(row.appointmentDate).toLocaleDateString() },
    { header: 'Time', accessor: 'appointmentTime' },
    { 
      header: 'Status', 
      cell: (row) => {
        let color = 'bg-slate-100 text-slate-800';
        if (row.status === 'confirmed') color = 'bg-blue-100 text-blue-800';
        if (row.status === 'completed') color = 'bg-green-100 text-green-800';
        if (row.status === 'cancelled') color = 'bg-red-100 text-red-800';
        if (row.status === 'pending') color = 'bg-yellow-100 text-yellow-800';
        return <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase ${color}`}>{row.status}</span>;
      }
    },
    {
      header: 'Actions',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <Link to={`/doctor/patients/${row.patientId?._id}`} className="text-blue-600 hover:underline text-sm font-medium">History</Link>
          {row.status === 'confirmed' && (
            <Link to={`/doctor/prescriptions/create/${row._id}?patientId=${row.patientId?._id}`} className="text-green-600 hover:underline text-sm font-medium">Consult & Prescribe</Link>
          )}
          {(row.status === 'confirmed' || row.status === 'pending') && (
            <button 
              onClick={() => {
                if(window.confirm('Mark as completed?')) completeMutation.mutate(row._id);
              }}
              className="text-slate-500 hover:text-slate-700 text-sm font-medium"
            >
              Complete
            </button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Appointments</h2>
          <p className="text-slate-500">Manage your patient consultations.</p>
        </div>
        <div className="flex bg-white rounded-lg p-1 border border-slate-200">
          <button 
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'today' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
            onClick={() => setFilter('today')}
          >
            Today
          </button>
          <button 
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${filter === 'all' ? 'bg-blue-600 text-white shadow' : 'text-slate-600 hover:bg-slate-50'}`}
            onClick={() => setFilter('all')}
          >
            All Appointments
          </button>
        </div>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={appointments} keyField="_id" />
      )}
    </div>
  );
};

export default DoctorAppointments;
