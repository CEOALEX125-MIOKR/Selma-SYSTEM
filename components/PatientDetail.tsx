import React, { useState, useEffect, useCallback } from 'react';
import { Patient, JournalEntry } from '../types';
import { summarizeJournalEntry, generatePatientFriendlySummary } from '../services/geminiService';
import JournalEntryComponent from './JournalEntry';

interface PatientDetailProps {
  patient: Patient;
  onBack: () => void;
}

const PatientDetail: React.FC<PatientDetailProps> = ({ patient, onBack }) => {
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(patient.journalEntries[0] || null);
  const [summary, setSummary] = useState('');
  const [patientFriendlySummary, setPatientFriendlySummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateSummaries = useCallback(async (entry: JournalEntry) => {
    setIsLoading(true);
    const [clinicianSummary, patientSummary] = await Promise.all([
      summarizeJournalEntry(entry),
      generatePatientFriendlySummary(entry)
    ]);
    setSummary(clinicianSummary);
    setPatientFriendlySummary(patientSummary);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (selectedEntry) {
      generateSummaries(selectedEntry);
    }
  }, [selectedEntry, generateSummaries]);

  const handleSelectEntry = (entry: JournalEntry) => {
    setSelectedEntry(entry);
  };
  
  const SummaryCard = ({ title, content, iconClass }: { title: string, content: string, iconClass: string }) => (
    <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50">
      <h3 className="text-lg font-semibold text-green-400 flex items-center">
        <i className={`fas ${iconClass} mr-3`}></i>
        {title}
      </h3>
      {isLoading ? (
        <div className="space-y-2 mt-2 animate-pulse">
            <div className="h-4 bg-gray-700 rounded w-3/4"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-5/6"></div>
        </div>
      ) : (
        <p className="text-gray-300 mt-2 whitespace-pre-wrap font-mono text-sm">{content}</p>
      )}
    </div>
  );

  return (
    <div className="h-full flex flex-col text-gray-200">
      <header className="flex items-center justify-between pb-4 border-b border-gray-700/50">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-4 text-gray-400 hover:text-white transition">
            <i className="fas fa-arrow-left text-xl"></i>
          </button>
          <img src={patient.avatar} alt={patient.name} className="w-16 h-16 rounded-full object-cover border-2 border-green-400" />
          <div className="ml-4">
            <h1 className="text-3xl font-bold text-white">{patient.name}</h1>
            <p className="text-gray-400">{patient.condition}</p>
          </div>
        </div>
        <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition">
          New Entry
        </button>
      </header>

      <div className="flex-1 flex mt-6 gap-6 overflow-hidden">
        <div className="w-1/3 flex flex-col">
            <h2 className="text-xl font-semibold mb-4 text-white">Journal History</h2>
            <div className="flex-1 overflow-y-auto bg-gray-800/30 p-2 rounded-lg border border-gray-700/50">
            {patient.journalEntries.map(entry => (
                <div key={entry.id} onClick={() => handleSelectEntry(entry)} className={`p-3 mb-2 rounded-lg cursor-pointer transition ${selectedEntry?.id === entry.id ? 'bg-green-600/40' : 'hover:bg-gray-700/50'}`}>
                <h4 className="font-bold text-white">{entry.title}</h4>
                <p className="text-sm text-gray-400">{entry.date}</p>
                </div>
            ))}
            </div>
        </div>

        <div className="w-2/3 flex flex-col overflow-y-auto pr-2">
            {selectedEntry ? (
                <div className="space-y-6">
                    <JournalEntryComponent entry={selectedEntry} />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <SummaryCard title="AI Clinician Summary" content={summary} iconClass="fa-clipboard-list" />
                      <SummaryCard title="AI Patient Explanation" content={patientFriendlySummary} iconClass="fa-user-graduate" />
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-center h-full bg-gray-800/30 rounded-lg border border-gray-700/50">
                    <p className="text-gray-500">Select a journal entry to view details.</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default PatientDetail;