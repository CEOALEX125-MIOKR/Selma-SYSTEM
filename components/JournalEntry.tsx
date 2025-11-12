import React, { useState } from 'react';
import { JournalEntry } from '../types';

interface JournalEntryProps {
  entry: JournalEntry;
}

const JournalEntryComponent: React.FC<JournalEntryProps> = ({ entry }) => {
    const [isExpanded, setIsExpanded] = useState(true);
  
    const Section = ({ title, content }: { title: string; content: string }) => (
      <div>
        <h4 className="font-semibold text-md text-green-300 uppercase tracking-wider">{title}</h4>
        <p className="text-gray-300 mt-1 whitespace-pre-wrap">{content}</p>
      </div>
    );
  
    return (
      <div className="bg-gray-800/50 p-5 rounded-lg border border-gray-700/50">
        <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
          <div>
            <h2 className="text-2xl font-bold text-white">{entry.title}</h2>
            <p className="text-gray-400">{entry.date}</p>
          </div>
          <i className={`fas fa-chevron-down text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}></i>
        </div>
  
        {isExpanded && (
          <div className="mt-6 space-y-4 border-t border-gray-700/50 pt-4">
            <Section title="Subjective" content={entry.subjective} />
            <Section title="Objective" content={entry.objective} />
            <Section title="Assessment" content={entry.assessment} />
            <Section title="Plan" content={entry.plan} />
          </div>
        )}
      </div>
    );
  };
  
  export default JournalEntryComponent;