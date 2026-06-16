import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from '../../../api/axios';
import Loader from '../../components/Loader';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const BookAppointment = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    appointmentTime: '',
    reasonForVisit: '',
  });

  const { data: doctors, isLoading } = useQuery({
    queryKey: ['doctorsList'],
    queryFn: async () => {
      const res = await axiosInstance.get('/patient/doctors');
      return res.data;
    }
  });

  const mutation = useMutation({
    mutationFn: (newAppointment) => {
      return axiosInstance.post('/patient/appointments', newAppointment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['patientAppointments'] });
      toast.success('Appointment booked successfully!');
      navigate('/patient/appointments');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    }
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  if (isLoading) return <Loader />;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Book Appointment</h2>
        <p className="text-slate-500">Schedule a visit with our specialists.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Select Doctor</label>
            <select 
              name="doctorId"
              required
              value={formData.doctorId}
              onChange={handleChange}
              className="input-field"
            >
              <option value="">-- Choose a Doctor --</option>
              {doctors?.map(doc => (
                <option key={doc.userId._id} value={doc.userId._id}>
                  {doc.userId.name} - {doc.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Date</label>
              <input
                type="date"
                name="appointmentDate"
                required
                min={new Date().toISOString().split('T')[0]}
                value={formData.appointmentDate}
                onChange={handleChange}
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Preferred Time</label>
              <select 
                name="appointmentTime"
                required
                value={formData.appointmentTime}
                onChange={handleChange}
                className="input-field"
              >
                <option value="">-- Choose Time --</option>
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="11:00 AM">11:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="03:00 PM">03:00 PM</option>
                <option value="04:00 PM">04:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Reason for Visit / Symptoms</label>
            <textarea
              name="reasonForVisit"
              required
              rows="4"
              value={formData.reasonForVisit}
              onChange={handleChange}
              className="input-field"
              placeholder="E.g., Mild fever and headache for the last 2 days..."
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button 
              type="submit" 
              className="btn-primary"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? 'Booking...' : 'Confirm Appointment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
