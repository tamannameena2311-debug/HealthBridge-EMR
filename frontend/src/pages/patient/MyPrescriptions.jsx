import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';

const MyPrescriptions = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['patientPrescriptions'],
    queryFn: async () => {
      const res = await axiosInstance.get('/patient/prescriptions');
      return res.data;
    }
  });

  const [expandedId, setExpandedId] = useState(null);

  if (isLoading) return <Loader />;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">My Prescriptions</h2>
        <p className="text-slate-500">Access all your digital prescriptions.</p>
      </div>

      {data?.length === 0 ? (
        <div className="card text-center py-10">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">You don't have any prescriptions yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {data?.map((rx) => (
            <div key={rx._id} className="card overflow-hidden transition-shadow hover:shadow-md">
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setExpandedId(expandedId === rx._id ? null : rx._id)}
              >
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <FileText className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">Dr. {rx.doctorId?.name}</h3>
                    <p className="text-sm text-slate-500">{new Date(rx.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-md text-sm font-medium">
                    {rx.diagnosis}
                  </span>
                  {expandedId === rx._id ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </div>
              </div>

              {expandedId === rx._id && (
                <div className="mt-6 border-t border-slate-100 pt-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-slate-700 mb-2 border-b pb-1">Medicines</h4>
                      <ul className="space-y-3">
                        {rx.medicines.map((med, idx) => (
                          <li key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                            <p className="font-bold text-slate-800 text-sm">{med.medicineName}</p>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-xs text-slate-600">
                              <span><span className="font-medium text-slate-500">Dosage:</span> {med.dosage}</span>
                              <span><span className="font-medium text-slate-500">Frequency:</span> {med.frequency}</span>
                              <span><span className="font-medium text-slate-500">Duration:</span> {med.duration}</span>
                            </div>
                            {med.instructions && (
                              <p className="mt-1 text-xs text-slate-500 italic">Note: {med.instructions}</p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="space-y-4">
                      {rx.symptoms && rx.symptoms.length > 0 && (
                        <div>
                          <h4 className="font-semibold text-slate-700 text-sm">Symptoms</h4>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {rx.symptoms.map((s, i) => (
                              <span key={i} className="px-2 py-1 bg-red-50 text-red-700 rounded-md text-xs">{s}</span>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {rx.advice && (
                        <div>
                          <h4 className="font-semibold text-slate-700 text-sm">Doctor's Advice</h4>
                          <p className="text-sm text-slate-600 bg-yellow-50 p-3 rounded-lg mt-1 border border-yellow-100">
                            {rx.advice}
                          </p>
                        </div>
                      )}

                      {rx.followUpDate && (
                        <div>
                          <h4 className="font-semibold text-slate-700 text-sm">Follow-up Date</h4>
                          <p className="text-sm text-slate-600 mt-1">
                            {new Date(rx.followUpDate).toLocaleDateString()}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPrescriptions;
