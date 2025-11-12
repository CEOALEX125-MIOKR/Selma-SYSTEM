
import React from 'react';

const Calendar: React.FC = () => {
  return (
    <div className="h-full flex flex-col bg-gray-900 text-gray-200">
      <header className="px-6 py-4">
        <h1 className="text-3xl font-bold tracking-tight text-white">Calendar</h1>
        <p className="text-gray-400 mt-1">Manage your schedule and bookings.</p>
      </header>
      <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
        <div className="text-center">
          <i className="fas fa-calendar-alt text-6xl text-gray-600 mb-4"></i>
          <h2 className="text-2xl font-semibold text-gray-400">Calendar Feature Coming Soon</h2>
          <p className="text-gray-500 mt-2">A fully integrated booking and scheduling system is under development.</p>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
