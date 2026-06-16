import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { File } from 'lucide-react';

const ManageReports = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['adminReports'],
    queryFn: async () => {
      const res = await axiosInstance.get('/admin/reports');
      return res.data;
    }
  });

  const columns = [
    { header: 'Report Name', cell: (row) => <span className="font-semibold text-slate-800">{row.reportName}</span> },
    { header: 'Patient', cell: (row) => <span className="font-medium text-slate-700">{row.patientId?.name}</span> },
    { header: 'Type', accessor: 'reportType' },
    { header: 'Uploaded Date', cell: (row) => new Date(row.uploadedAt).toLocaleDateString() },
    { 
      header: 'File', 
      cell: (row) => (
        <a 
          href={`${import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000'}${row.fileUrl}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium text-sm bg-blue-50 px-3 py-1 rounded-full w-max"
        >
          <File className="w-4 h-4" /> View
        </a>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Manage Reports</h2>
        <p className="text-slate-500">View all patient lab reports.</p>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={data} keyField="_id" />
      )}
    </div>
  );
};

export default ManageReports;
