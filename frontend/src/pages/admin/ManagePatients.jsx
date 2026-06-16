import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';

const ManagePatients = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminPatients'],
    queryFn: async () => {
      const res = await axiosInstance.get('/admin/patients');
      return res.data;
    }
  });

  const columns = [
    { header: 'Name', cell: (row) => <span className="font-semibold text-slate-800">{row.name}</span> },
    { header: 'Email', accessor: 'email' },
    { header: 'Phone', accessor: 'phone' },
    { header: 'Gender', cell: (row) => <span className="capitalize">{row.gender || '-'}</span> },
    { 
      header: 'Joined On', 
      cell: (row) => new Date(row.createdAt).toLocaleDateString()
    },
    { 
      header: 'Status', 
      cell: (row) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${row.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {row.isActive ? 'Active' : 'Inactive'}
        </span>
      ) 
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Manage Patients</h2>
        <p className="text-slate-500">View all registered patients.</p>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={data} keyField="_id" />
      )}
    </div>
  );
};

export default ManagePatients;
