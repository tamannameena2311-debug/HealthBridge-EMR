import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ShieldCheck, Users, Calendar, FileText } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Activity className="text-blue-600 w-8 h-8" />
          <h1 className="text-2xl font-bold text-slate-800">HealthBridge</h1>
        </div>
        <div className="space-x-4">
          <Link to="/login" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Login</Link>
          <Link to="/register" className="btn-primary">Sign Up</Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center text-center px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            Modern Healthcare <span className="text-blue-600">Simplified</span>
          </h2>
          <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
            HealthBridge EMR is a comprehensive platform connecting patients, doctors, and clinics seamlessly for better healthcare management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link to="/register" className="btn-primary text-lg px-8 py-4 shadow-lg shadow-blue-500/30">Get Started as Patient</Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-4">Clinic / Doctor Login</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="card hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-600">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Easy Appointments</h3>
              <p className="text-slate-600">Book, reschedule, or cancel appointments with just a few clicks. Say goodbye to waiting on the phone.</p>
            </div>
            
            <div className="card hover:shadow-md transition-shadow">
              <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-green-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Digital Records</h3>
              <p className="text-slate-600">Access all your prescriptions, lab reports, and medical history in one secure, centralized place.</p>
            </div>

            <div className="card hover:shadow-md transition-shadow">
              <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-purple-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Secure & Private</h3>
              <p className="text-slate-600">Your health data is encrypted and strictly access-controlled ensuring your complete privacy.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center">
        <p>&copy; {new Date().getFullYear()} HealthBridge EMR. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
