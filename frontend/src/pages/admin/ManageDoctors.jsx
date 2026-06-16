import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';

const ManageDoctors = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminDoctors'],
    queryFn: async () => {
      const res = await axiosInstance.get('/admin/doctors');
      return res.data;
    }
  });

  const columns = [
    { header: 'Name', cell: (row) => <span className="font-semibold text-slate-800">{row.userId?.name}</span> },
    { header: 'Email', cell: (row) => row.userId?.email },
    { header: 'Specialization', accessor: 'specialization' },
    { header: 'Fee', cell: (row) => `$${row.consultationFee}` },
    { 
      header: 'Status', 
      cell: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {row.status}
        </span>
      ) 
    },
    { 
      header: 'Actions', 
      cell: (row) => (
        <div className="flex gap-2">
          {/* Action buttons could go here */}
          <button className="text-blue-600 hover:underline text-sm font-medium">Edit</button>
        </div>
      ) 
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Manage Doctors</h2>
          <p className="text-slate-500">Add, edit or deactivate doctor accounts.</p>
        </div>
        <Link to="/admin/doctors/add" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Doctor
        </Link>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={data} keyField="_id" />
      )}
    </div>
  );
};

export default ManageDoctors;
