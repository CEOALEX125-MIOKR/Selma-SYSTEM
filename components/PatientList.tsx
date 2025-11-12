import React, { useState } from 'react';
import { Patient } from '../types';
import { SearchIcon, ChevronDownIcon } from './Icons';

interface PatientListProps {
  onSelectPatient: (patient: Patient) => void;
}

const mockPatients: Patient[] = [
  { id: '1', name: 'John Doe', avatar: 'https://picsum.photos/id/1005/200/200', lastVisit: '2024-07-28', condition: 'Lower Back Pain', journalEntries: [{id: 'j1', date: '2024-07-28', title: 'Initial Assessment', subjective: 'Patient reports sharp pain in lower back.', objective: 'Limited range of motion in lumbar spine.', assessment: 'Suspected lumbar strain.', plan: 'Ice, rest, gentle stretching.'}]},
  { id: '2', name: 'Jane Smith', avatar: 'https://picsum.photos/id/1011/200/200', lastVisit: '2024-07-27', condition: 'ACL Recovery', journalEntries: [{id: 'j2', date: '2024-07-27', title: 'Post-Op Week 2', subjective: 'Feeling stronger, less swelling.', objective: 'Improved knee flexion to 90 degrees.', assessment: 'Good progress.', plan: 'Continue current exercise protocol.'}]},
  { id: '3', name: 'Robert Johnson', avatar: 'https://picsum.photos/id/1012/200/200', lastVisit: '2024-07-25', condition: 'Rotator Cuff Tear', journalEntries: []},
  { id: '4', name: 'Emily Williams', avatar: 'https://picsum.photos/id/1027/200/200', lastVisit: '2024-07-22', condition: 'Tennis Elbow', journalEntries: []},
];


const PatientList: React.FC<PatientListProps> = ({ onSelectPatient }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPatients = mockPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-gray-900 text-gray-200">
      <header className="px-6 py-4">
        <h1 className="text-3xl font-bold tracking-tight text-white">Patients</h1>
        <p className="text-gray-400 mt-1">Manage your patient records efficiently.</p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-auto">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <SearchIcon />
                </span>
                <input
                    type="text"
                    placeholder="Search patients..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full sm:w-64 bg-gray-800/50 border border-gray-700 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
                />
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 text-gray-300 bg-gray-800/50 border border-gray-700 px-4 py-2 rounded-lg hover:bg-gray-700/70 transition">
                Sort By <ChevronDownIcon />
              </button>
              <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition">
                Add New Patient
              </button>
            </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPatients.map(patient => (
            <div
              key={patient.id}
              onClick={() => onSelectPatient(patient)}
              className="bg-gray-800/50 rounded-lg p-5 cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-green-600/20 transition-all duration-300 border border-gray-700/50"
            >
              <div className="flex items-center mb-4">
                <img src={patient.avatar} alt={patient.name} className="w-16 h-16 rounded-full object-cover border-2 border-green-500" />
                <div className="ml-4">
                  <h3 className="font-bold text-lg text-white">{patient.name}</h3>
                  <p className="text-sm text-gray-400">{patient.condition}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-400">Last Visit: <span className="text-gray-200 font-medium">{patient.lastVisit}</span></p>
                <button className="mt-4 w-full bg-green-600/80 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 text-sm">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientList;