import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import axiosInstance from '../../../api/axios';
import { toast } from 'react-toastify';
import Loader from '../../components/Loader';

const PatientProfile = () => {
  const { user, login } = useAuth();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    bloodGroup: '',
    allergies: '',
    medicalConditions: '',
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axiosInstance.get('/auth/me');
        setProfileData(res.data);
        setFormData({
          name: res.data.user.name || '',
          phone: res.data.user.phone || '',
          address: res.data.user.address || '',
          bloodGroup: res.data.profile?.bloodGroup || '',
          allergies: res.data.profile?.allergies?.join(', ') || '',
          medicalConditions: res.data.profile?.medicalConditions?.join(', ') || '',
        });
      } catch (error) {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const payload = {
        ...formData,
        allergies: formData.allergies.split(',').map(item => item.trim()).filter(Boolean),
        medicalConditions: formData.medicalConditions.split(',').map(item => item.trim()).filter(Boolean),
      };
      
      const res = await axiosInstance.put('/auth/profile', payload);
      login(res.data, res.data.token);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Update failed');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">My Profile</h2>
        <p className="text-slate-500">Manage your personal and medical information.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Personal Info</h3>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input type="email" value={profileData?.user?.email || ''} className="input-field bg-slate-100 cursor-not-allowed" disabled />
                <p className="text-xs text-slate-400 mt-1">Email cannot be changed.</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="input-field" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                <textarea name="address" value={formData.address} onChange={handleChange} className="input-field" rows="3"></textarea>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold border-b pb-2">Medical Profile</h3>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Blood Group</label>
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} className="input-field">
                  <option value="">Select</option>
                  <option value="A+">A+</option><option value="A-">A-</option>
                  <option value="B+">B+</option><option value="B-">B-</option>
                  <option value="AB+">AB+</option><option value="AB-">AB-</option>
                  <option value="O+">O+</option><option value="O-">O-</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Allergies (comma separated)</label>
                <textarea name="allergies" value={formData.allergies} onChange={handleChange} className="input-field" rows="2" placeholder="Peanuts, Penicillin"></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Medical Conditions (comma separated)</label>
                <textarea name="medicalConditions" value={formData.medicalConditions} onChange={handleChange} className="input-field" rows="2" placeholder="Diabetes, Hypertension"></textarea>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <button type="submit" className="btn-primary" disabled={updating}>
              {updating ? 'Saving...' : 'Save Profile Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientProfile;
