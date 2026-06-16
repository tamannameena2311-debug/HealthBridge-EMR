import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { toast } from 'react-toastify';

const MyAppointments = () => {
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['patientAppointments'],
    queryFn: async () => {
      const res = await axiosInstance.get('/patient/appointments');
      return res.data;
    }
  });

  const cancelMutation = useMutation({
    mutationFn: (id) => axiosInstance.put(`/patient/appointments/${id}/cancel`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patientAppointments'] });
      toast.success('Appointment cancelled successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to cancel appointment');
    }
  });

  const columns = [
    { header: 'Doctor', accessor: 'doctorId', cell: (row) => row.doctorId?.name || 'Unknown' },
    { header: 'Date', accessor: 'appointmentDate', cell: (row) => new Date(row.appointmentDate).toLocaleDateString() },
    { header: 'Time', accessor: 'appointmentTime' },
    { header: 'Reason', accessor: 'reasonForVisit', cell: (row) => <span className="truncate max-w-xs block">{row.reasonForVisit}</span> },
    { 
      header: 'Status', 
      accessor: 'status',
      cell: (row) => {
        let color = 'bg-slate-100 text-slate-800';
        if (row.status === 'confirmed') color = 'bg-blue-100 text-blue-800';
        if (row.status === 'completed') color = 'bg-green-100 text-green-800';
        if (row.status === 'cancelled') color = 'bg-red-100 text-red-800';
        if (row.status === 'pending') color = 'bg-yellow-100 text-yellow-800';
        return <span className={`px-2 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${color}`}>{row.status}</span>;
      }
    },
    {
      header: 'Action',
      cell: (row) => (
        row.status !== 'cancelled' && row.status !== 'completed' ? (
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to cancel this appointment?')) {
                cancelMutation.mutate(row._id);
              }
            }}
            className="text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Cancel
          </button>
        ) : <span className="text-slate-300">-</span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">My Appointments</h2>
        <p className="text-slate-500">View and manage your consultation history.</p>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={data} keyField="_id" />
      )}
    </div>
  );
};

export default MyAppointments;
