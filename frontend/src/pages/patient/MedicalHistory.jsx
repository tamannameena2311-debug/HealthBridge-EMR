import React from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';

const MedicalHistory = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['patientMedicalHistory'],
    queryFn: async () => {
      const res = await axiosInstance.get('/patient/medical-history');
      return res.data;
    }
  });

  const columns = [
    { header: 'Date', accessor: 'createdAt', cell: (row) => new Date(row.createdAt).toLocaleDateString() },
    { header: 'Doctor', accessor: 'doctorId', cell: (row) => row.doctorId?.name || 'Unknown' },
    { header: 'Diagnosis', accessor: 'diagnosis', cell: (row) => <span className="font-semibold text-slate-700">{row.diagnosis}</span> },
    { header: 'Symptoms', accessor: 'symptoms', cell: (row) => row.symptoms?.join(', ') || '-' },
    { header: 'Treatment Summary', accessor: 'treatmentSummary', cell: (row) => <span className="text-sm">{row.treatmentSummary || '-'}</span> },
  ];

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Medical History</h2>
        <p className="text-slate-500">A complete log of your past diagnoses and treatments.</p>
      </div>

      <Table columns={columns} data={data} keyField="_id" />
    </div>
  );
};

export default MedicalHistory;
