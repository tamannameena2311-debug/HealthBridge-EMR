import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import { toast } from 'react-toastify';

const AddDoctor = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    specialization: '',
    department: '',
    experience: '',
    qualification: '',
    consultationFee: ''
  });

  const mutation = useMutation({
    mutationFn: (newDoc) => axiosInstance.post('/admin/doctors', newDoc),
    onSuccess: () => {
      toast.success('Doctor added successfully!');
      queryClient.invalidateQueries({ queryKey: ['adminDoctors'] });
      navigate('/admin/doctors');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to add doctor');
    }
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Add New Doctor</h2>
        <p className="text-slate-500">Create a new doctor profile and credentials.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input type="text" name="name" required value={formData.name} onChange={handleChange} className="input-field" placeholder="Dr. John Doe" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input type="email" name="email" required value={formData.email} onChange={handleChange} className="input-field" placeholder="doctor@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Temporary Password</label>
              <input type="password" name="password" required value={formData.password} onChange={handleChange} className="input-field" placeholder="••••••••" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
              <input type="text" name="phone" required value={formData.phone} onChange={handleChange} className="input-field" placeholder="+1 234 567 890" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Specialization</label>
              <input type="text" name="specialization" required value={formData.specialization} onChange={handleChange} className="input-field" placeholder="Cardiologist" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <input type="text" name="department" value={formData.department} onChange={handleChange} className="input-field" placeholder="Cardiology" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years)</label>
              <input type="text" name="experience" value={formData.experience} onChange={handleChange} className="input-field" placeholder="10 Years" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Qualification</label>
              <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} className="input-field" placeholder="MBBS, MD" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Fee ($)</label>
              <input type="number" name="consultationFee" required value={formData.consultationFee} onChange={handleChange} className="input-field" placeholder="50" />
            </div>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary" disabled={mutation.isPending}>
              {mutation.isPending ? 'Saving...' : 'Add Doctor'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDoctor;
