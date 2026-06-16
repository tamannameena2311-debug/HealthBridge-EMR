import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import Table from '../../components/Table';
import { toast } from 'react-toastify';
import { Upload, File } from 'lucide-react';

const LabReports = () => {
  const queryClient = useQueryClient();
  const [file, setFile] = useState(null);
  const [reportName, setReportName] = useState('');
  const [reportType, setReportType] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['patientLabReports'],
    queryFn: async () => {
      const res = await axiosInstance.get('/patient/lab-reports');
      return res.data;
    }
  });

  const uploadMutation = useMutation({
    mutationFn: (formData) => axiosInstance.post('/patient/lab-reports', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patientLabReports'] });
      toast.success('Report uploaded successfully');
      setFile(null);
      setReportName('');
      setReportType('');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to upload report');
    }
  });

  const handleUpload = (e) => {
    e.preventDefault();
    if (!file) {
      toast.error('Please select a file');
      return;
    }
    const formData = new FormData();
    formData.append('reportFile', file);
    formData.append('reportName', reportName);
    formData.append('reportType', reportType);

    uploadMutation.mutate(formData);
  };

  const columns = [
    { header: 'Report Name', accessor: 'reportName', cell: (row) => <span className="font-medium text-slate-800">{row.reportName}</span> },
    { header: 'Type', accessor: 'reportType' },
    { header: 'Upload Date', accessor: 'uploadedAt', cell: (row) => new Date(row.uploadedAt).toLocaleDateString() },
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
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Lab Reports</h2>
        <p className="text-slate-500">Upload and manage your medical test reports.</p>
      </div>

      <div className="card bg-blue-50/50 border-blue-100">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <Upload className="text-blue-500" /> Upload New Report
        </h3>
        <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Report Name *</label>
            <input 
              type="text" 
              required
              value={reportName}
              onChange={(e) => setReportName(e.target.value)}
              className="input-field" 
              placeholder="E.g., Blood Test"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">Type (Optional)</label>
            <input 
              type="text" 
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="input-field" 
              placeholder="E.g., Pathology"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-1">File (PDF/Image) *</label>
            <input 
              type="file" 
              required
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 outline-none"
            />
          </div>
          <div className="md:col-span-1">
            <button 
              type="submit" 
              className="w-full btn-primary h-[42px]"
              disabled={uploadMutation.isPending}
            >
              {uploadMutation.isPending ? 'Uploading...' : 'Upload File'}
            </button>
          </div>
        </form>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-slate-800 mb-4">My Uploaded Reports</h3>
        {isLoading ? <Loader /> : (
          <Table columns={columns} data={data} keyField="_id" />
        )}
      </div>
    </div>
  );
};

export default LabReports;
