import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  FileText, 
  Users, 
  Activity, 
  Settings, 
  Stethoscope,
  ClipboardList
} from 'lucide-react';

const Sidebar = ({ role }) => {
  const getNavItems = () => {
    switch (role) {
      case 'patient':
        return [
          { name: 'Dashboard', path: '/patient/dashboard', icon: LayoutDashboard },
          { name: 'Book Appointment', path: '/patient/book-appointment', icon: Calendar },
          { name: 'My Appointments', path: '/patient/appointments', icon: ClipboardList },
          { name: 'Prescriptions', path: '/patient/prescriptions', icon: FileText },
          { name: 'Medical History', path: '/patient/medical-history', icon: Activity },
          { name: 'Lab Reports', path: '/patient/lab-reports', icon: Activity },
          { name: 'Profile', path: '/patient/profile', icon: Settings },
        ];
      case 'doctor':
        return [
          { name: 'Dashboard', path: '/doctor/dashboard', icon: LayoutDashboard },
          { name: 'Appointments', path: '/doctor/appointments', icon: Calendar },
          { name: 'Prescriptions', path: '/doctor/prescriptions', icon: FileText },
        ];
      case 'admin':
        return [
          { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
          { name: 'Doctors', path: '/admin/doctors', icon: Stethoscope },
          { name: 'Patients', path: '/admin/patients', icon: Users },
          { name: 'Appointments', path: '/admin/appointments', icon: Calendar },
          { name: 'Reports', path: '/admin/reports', icon: FileText },
          { name: 'Analytics', path: '/admin/analytics', icon: Activity },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col h-full shrink-0">
      <div className="h-16 flex items-center justify-center border-b border-slate-800">
        <h1 className="text-xl font-bold text-white tracking-wider flex items-center gap-2">
          <Activity className="text-blue-500" />
          HealthBridge
        </h1>
      </div>
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-3">
          {navItems.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-blue-600 text-white font-medium' 
                      : 'hover:bg-slate-800 hover:text-white'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
