
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import PatientList from './components/PatientList';
import PatientDetail from './components/PatientDetail';
import Dashboard from './components/Dashboard';
import Calendar from './components/Calendar';
import LandingPage from './components/LandingPage';
import { Patient } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [activeView, setActiveView] = useState('dashboard');

  const handleSelectPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setActiveView('patientDetail');
  };
  
  const handleBackToList = () => {
    setSelectedPatient(null);
    setActiveView('patients');
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'patients':
        return <PatientList onSelectPatient={handleSelectPatient} />;
      case 'patientDetail':
        return selectedPatient ? <PatientDetail patient={selectedPatient} onBack={handleBackToList} /> : <PatientList onSelectPatient={handleSelectPatient} />;
      case 'calendar':
        return <Calendar />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-900 font-sans">
      <Sidebar setActiveView={setActiveView} activeView={activeView} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
