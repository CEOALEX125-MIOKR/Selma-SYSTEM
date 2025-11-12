import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const data = [
  { name: 'Mon', appointments: 4 },
  { name: 'Tue', appointments: 6 },
  { name: 'Wed', appointments: 8 },
  { name: 'Thu', appointments: 5 },
  { name: 'Fri', appointments: 7 },
  { name: 'Sat', appointments: 3 },
];

const StatCard = ({ title, value, iconClass, color }: { title: string, value: string, iconClass: string, color: string }) => (
    <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-5 flex items-center">
        <div className={`text-3xl p-4 rounded-full ${color}`}>
            <i className={`fas ${iconClass}`}></i>
        </div>
        <div className="ml-4">
            <p className="text-gray-400 text-sm">{title}</p>
            <p className="text-white text-2xl font-bold">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-gray-900 text-gray-200">
      <header className="px-6 py-4">
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Welcome back, Dr. Anya Sharma.</p>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard title="Today's Appointments" value="12" iconClass="fa-calendar-check" color="bg-green-500/20 text-green-400" />
            <StatCard title="New Patients" value="3" iconClass="fa-user-plus" color="bg-blue-500/20 text-blue-400" />
            <StatCard title="Pending Journals" value="5" iconClass="fa-file-medical" color="bg-yellow-500/20 text-yellow-400" />
            <StatCard title="Total Patients" value="128" iconClass="fa-users" color="bg-purple-500/20 text-purple-400" />
        </div>

        {/* Chart and Upcoming Appointments */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-gray-800/50 border border-gray-700/50 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Weekly Appointments</h2>
                <div style={{ width: '100%', height: 300 }}>
                    <ResponsiveContainer>
                        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                            <XAxis dataKey="name" stroke="#A0AEC0" />
                            <YAxis stroke="#A0AEC0" />
                            <Tooltip contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                            <Bar dataKey="appointments" fill="#22c55e" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-white mb-4">Upcoming Appointments</h2>
                <div className="space-y-4">
                    {/* Appointment Item */}
                    <div className="flex items-center">
                        <img src="https://picsum.photos/id/1005/200/200" alt="John Doe" className="w-10 h-10 rounded-full object-cover" />
                        <div className="ml-3">
                            <p className="font-semibold text-white">John Doe</p>
                            <p className="text-sm text-gray-400">10:00 AM - Follow-up</p>
                        </div>
                    </div>
                     <div className="flex items-center">
                        <img src="https://picsum.photos/id/1011/200/200" alt="Jane Smith" className="w-10 h-10 rounded-full object-cover" />
                        <div className="ml-3">
                            <p className="font-semibold text-white">Jane Smith</p>
                            <p className="text-sm text-gray-400">11:30 AM - Initial Assessment</p>
                        </div>
                    </div>
                     <div className="flex items-center">
                        <img src="https://picsum.photos/id/1027/200/200" alt="Emily Williams" className="w-10 h-10 rounded-full object-cover" />
                        <div className="ml-3">
                            <p className="font-semibold text-white">Emily Williams</p>
                            <p className="text-sm text-gray-400">01:00 PM - Routine Check</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;