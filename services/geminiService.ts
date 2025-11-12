
import { GoogleGenAI } from "@google/genai";
import { JournalEntry } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const summarizeJournalEntry = async (entry: JournalEntry): Promise<string> => {
  const prompt = `Summarize the following physiotherapy journal entry for a quick overview. Focus on key observations, progress, and next steps.
  
  Date: ${entry.date}
  Title: ${entry.title}
  
  Subjective: ${entry.subjective}
  Objective: ${entry.objective}
  Assessment: ${entry.assessment}
  Plan: ${entry.plan}

  Provide a concise summary.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing journal entry:", error);
    return "Could not generate summary.";
  }
};

export const generatePatientFriendlySummary = async (entry: JournalEntry): Promise<string> => {
  const prompt = `Explain the following physiotherapy journal entry in simple, non-technical terms for the patient. Explain what was observed, what it means for their recovery, and what the plan is moving forward.
  
  Date: ${entry.date}
  Title: ${entry.title}
  
  Subjective: ${entry.subjective}
  Objective: ${entry.objective}
  Assessment: ${entry.assessment}
  Plan: ${entry.plan}

  Provide an explanation that is easy for a patient to understand.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating patient-friendly summary:", error);
    return "Could not generate patient-friendly summary.";
  }
};
