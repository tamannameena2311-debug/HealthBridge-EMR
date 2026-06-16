import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import { toast } from 'react-toastify';
import { Plus, Trash2 } from 'lucide-react';

const CreatePrescription = () => {
  const { appointmentId } = useParams();
  const [searchParams] = useSearchParams();
  const patientId = searchParams.get('patientId');
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    diagnosis: '',
    symptoms: '',
    advice: '',
    doctorNotes: '',
    followUpDate: ''
  });

  const [medicines, setMedicines] = useState([
    { medicineName: '', dosage: '', frequency: '', duration: '', instructions: '' }
  ]);

  const mutation = useMutation({
    mutationFn: (payload) => axiosInstance.post('/doctor/prescriptions', payload),
    onSuccess: () => {
      toast.success('Prescription created and appointment completed!');
      queryClient.invalidateQueries({ queryKey: ['doctorAppointments'] });
      queryClient.invalidateQueries({ queryKey: ['doctorTodayAppointments'] });
      navigate('/doctor/appointments');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create prescription');
    }
  });

  const handleAddMedicine = () => {
    setMedicines([...medicines, { medicineName: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  };

  const handleRemoveMedicine = (index) => {
    const updated = [...medicines];
    updated.splice(index, 1);
    setMedicines(updated);
  };

  const handleMedicineChange = (index, field, value) => {
    const updated = [...medicines];
    updated[index][field] = value;
    setMedicines(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // validate medicines
    for (let m of medicines) {
      if (!m.medicineName || !m.dosage || !m.frequency || !m.duration) {
        toast.error('Please fill all required fields for medicines');
        return;
      }
    }

    const payload = {
      appointmentId,
      patientId,
      diagnosis: formData.diagnosis,
      symptoms: formData.symptoms.split(',').map(s => s.trim()).filter(Boolean),
      advice: formData.advice,
      doctorNotes: formData.doctorNotes,
      followUpDate: formData.followUpDate || null,
      medicines
    };

    mutation.mutate(payload);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Write Prescription</h2>
        <p className="text-slate-500">Create a digital prescription for the patient.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b pb-2 text-slate-800">Clinical Diagnosis</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Diagnosis *</label>
                <input 
                  type="text" 
                  required
                  className="input-field" 
                  placeholder="E.g., Viral Fever"
                  value={formData.diagnosis}
                  onChange={e => setFormData({...formData, diagnosis: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Symptoms (comma separated)</label>
                <input 
                  type="text" 
                  className="input-field" 
                  placeholder="Fever, Cough, Headache"
                  value={formData.symptoms}
                  onChange={e => setFormData({...formData, symptoms: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h3 className="text-lg font-bold text-slate-800">Medicines *</h3>
              <button type="button" onClick={handleAddMedicine} className="text-sm font-medium text-blue-600 flex items-center gap-1 hover:text-blue-800 transition-colors">
                <Plus className="w-4 h-4" /> Add Medicine
              </button>
            </div>
            
            {medicines.map((med, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 relative">
                {medicines.length > 1 && (
                  <button 
                    type="button" 
                    onClick={() => handleRemoveMedicine(idx)}
                    className="absolute top-4 right-4 text-slate-400 hover:text-red-500"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="lg:col-span-2">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Medicine Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g., Paracetamol 500mg"
                      className="input-field text-sm"
                      value={med.medicineName}
                      onChange={e => handleMedicineChange(idx, 'medicineName', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Dosage</label>
                    <input 
                      type="text" 
                      required
                      placeholder="1 tablet"
                      className="input-field text-sm"
                      value={med.dosage}
                      onChange={e => handleMedicineChange(idx, 'dosage', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Frequency</label>
                    <input 
                      type="text" 
                      required
                      placeholder="1-0-1 (Morning, Night)"
                      className="input-field text-sm"
                      value={med.frequency}
                      onChange={e => handleMedicineChange(idx, 'frequency', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-500 mb-1">Duration</label>
                    <input 
                      type="text" 
                      required
                      placeholder="5 days"
                      className="input-field text-sm"
                      value={med.duration}
                      onChange={e => handleMedicineChange(idx, 'duration', e.target.value)}
                    />
                  </div>
                  <div className="lg:col-span-3">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Instructions (Optional)</label>
                    <input 
                      type="text" 
                      placeholder="After food"
                      className="input-field text-sm"
                      value={med.instructions}
                      onChange={e => handleMedicineChange(idx, 'instructions', e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold border-b pb-2 text-slate-800">Additional Advice</h3>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">General Advice</label>
              <textarea 
                className="input-field" 
                rows="3"
                value={formData.advice}
                onChange={e => setFormData({...formData, advice: e.target.value})}
                placeholder="Drink plenty of water..."
              ></textarea>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Follow-up Date (Optional)</label>
                <input 
                  type="date" 
                  className="input-field" 
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.followUpDate}
                  onChange={e => setFormData({...formData, followUpDate: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Private Notes (Only you can see)</label>
                <input 
                  type="text" 
                  className="input-field" 
                  value={formData.doctorNotes}
                  onChange={e => setFormData({...formData, doctorNotes: e.target.value})}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t gap-3">
            <button 
              type="button" 
              onClick={() => navigate(-1)}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Saving...' : 'Save & Complete Consultation'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreatePrescription;
