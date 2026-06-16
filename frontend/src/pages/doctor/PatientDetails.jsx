import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import { FileText, ArrowLeft } from 'lucide-react';

const PatientDetails = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useQuery({
    queryKey: ['patientDetails', id],
    queryFn: async () => {
      const res = await axiosInstance.get(`/doctor/patients/${id}`);
      return res.data;
    },
    retry: false
  });

  if (isLoading) return <Loader />;
  
  if (error) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl text-red-500 font-bold mb-2">Access Denied</h3>
        <p className="text-slate-600">You are not authorized to view this patient's details or the patient does not exist.</p>
        <Link to="/doctor/dashboard" className="btn-primary mt-4 inline-block">Return to Dashboard</Link>
      </div>
    );
  }

  const { patient, medicalHistory, prescriptions } = data;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link to={-1} className="p-2 bg-white rounded-full border border-slate-200 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-5 h-5 text-slate-600" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Patient Details: {patient.name}</h2>
          <p className="text-slate-500">{patient.email} • {patient.phone}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold border-b pb-2 mb-4 text-slate-800">Basic Info</h3>
            <div className="space-y-3 text-sm">
              <p><span className="text-slate-500 font-medium">Gender:</span> <span className="capitalize">{patient.gender || '-'}</span></p>
              <p><span className="text-slate-500 font-medium">DOB:</span> {patient.dateOfBirth ? new Date(patient.dateOfBirth).toLocaleDateString() : '-'}</p>
              <p><span className="text-slate-500 font-medium">Address:</span> {patient.address || '-'}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-lg font-bold border-b pb-2 mb-4 text-slate-800">Medical History</h3>
            {medicalHistory.length === 0 ? (
              <p className="text-slate-500 text-sm">No medical history available.</p>
            ) : (
              <div className="space-y-4">
                {medicalHistory.map((history) => (
                  <div key={history._id} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-slate-800">{history.diagnosis || 'Diagnosis missing'}</h4>
                      <span className="text-xs text-slate-500 bg-white px-2 py-1 rounded shadow-sm border border-slate-100">
                        {new Date(history.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mb-2">
                      <span className="font-medium text-slate-700">Consulted by:</span> Dr. {history.doctorId?.name}
                    </p>
                    {history.symptoms && history.symptoms.length > 0 && (
                      <div className="mb-2">
                        <span className="font-medium text-xs text-slate-500">Symptoms:</span>
                        <div className="flex gap-1 flex-wrap mt-1">
                          {history.symptoms.map((s, i) => <span key={i} className="text-xs bg-red-50 text-red-700 px-2 rounded">{s}</span>)}
                        </div>
                      </div>
                    )}
                    <p className="text-sm text-slate-600">
                      <span className="font-medium">Treatment:</span> {history.treatmentSummary || '-'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="card">
            <h3 className="text-lg font-bold border-b pb-2 mb-4 text-slate-800">Past Prescriptions</h3>
            {prescriptions.length === 0 ? (
              <p className="text-slate-500 text-sm">No prescriptions found.</p>
            ) : (
              <div className="space-y-4">
                {prescriptions.map((rx) => (
                  <div key={rx._id} className="flex gap-3 bg-blue-50/50 p-3 rounded-lg border border-blue-100">
                    <FileText className="w-8 h-8 text-blue-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-800 truncate">{rx.diagnosis}</p>
                      <p className="text-xs text-slate-500 mb-2">{new Date(rx.createdAt).toLocaleDateString()} • Dr. {rx.doctorId?.name}</p>
                      <ul className="text-sm space-y-1">
                        {rx.medicines.map((m, i) => (
                          <li key={i} className="text-slate-700">
                            • <span className="font-medium">{m.medicineName}</span> ({m.dosage}, {m.frequency})
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDetails;
