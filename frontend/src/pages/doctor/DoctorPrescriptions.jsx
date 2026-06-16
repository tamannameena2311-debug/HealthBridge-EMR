import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { Link } from 'react-router-dom';

const DoctorPrescriptions = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['doctorPrescriptions'],
    queryFn: async () => {
      const res = await axiosInstance.get('/doctor/prescriptions');
      return res.data;
    }
  });

  const columns = [
    { header: 'Date', cell: (row) => new Date(row.createdAt).toLocaleDateString() },
    { header: 'Patient Name', cell: (row) => <span className="font-semibold">{row.patientId?.name}</span> },
    { header: 'Diagnosis', accessor: 'diagnosis' },
    { header: 'Medicines Count', cell: (row) => row.medicines?.length || 0 },
    { 
      header: 'Actions',
      cell: (row) => (
        <Link to={`/doctor/patients/${row.patientId?._id}`} className="text-blue-600 hover:underline text-sm font-medium">
          View Patient
        </Link>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">My Prescriptions</h2>
        <p className="text-slate-500">A log of all prescriptions you have issued.</p>
      </div>

      {isLoading ? <Loader /> : (
        <Table columns={columns} data={data} keyField="_id" />
      )}
    </div>
  );
};

export default DoctorPrescriptions;
