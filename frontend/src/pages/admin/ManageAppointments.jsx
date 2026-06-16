import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { toast } from 'react-toastify';

const ManageAppointments = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('all');

  const { data, isLoading } = useQuery({
    queryKey: ['adminAppointments'],
    queryFn: async () => {
      const res = await axiosInstance.get('/admin/appointments');
      return res.data;
    }
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => axiosInstance.put(`/admin/appointments/${id}/status`, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminAppointments'] });
      toast.success('Appointment status updated');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Update failed');
    }
  });

  const handleStatusChange = (id, newStatus) => {
    if(window.confirm(`Change status to ${newStatus}?`)) {
      statusMutation.mutate({ id, status: newStatus });
    }
  };

  const filteredData = filter === 'all' ? data : data?.filter(apt => apt.status === filter);

  const columns = [
    { header: 'Date', cell: (row) => new Date(row.appointmentDate).toLocaleDateString() },
    { header: 'Time', accessor: 'appointmentTime' },
    { header: 'Patient', cell: (row) => <span className="font-medium text-slate-800">{row.patientId?.name}</span> },
    { header: 'Doctor', cell: (row) => <span className="font-medium text-slate-800">Dr. {row.doctorId?.name}</span> },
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
        <select 
          className="text-sm border-slate-200 rounded px-2 py-1 bg-white outline-none focus:ring-1 focus:ring-blue-500"
          value={row.status}
          onChange={(e) => handleStatusChange(row._id, e.target.value)}
          disabled={row.status === 'completed' || row.status === 'cancelled'}
        >
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed" disabled>Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Manage Appointments</h2>
          <p className="text-slate-500">View and update appointment statuses.</p>
        </div>
        <select 
          className="input-field max-w-xs"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={filteredData} keyField="_id" />
      )}
    </div>
  );
};

export default ManageAppointments;
