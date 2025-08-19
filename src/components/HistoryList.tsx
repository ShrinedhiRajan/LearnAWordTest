import React from 'react';
import { Word } from '../data/wordDatabase';
interface HistoryListProps {
  words: Word[];
  onClearHistory: () => void;
}
export function HistoryList({
  words,
  onClearHistory
}: HistoryListProps) {
  if (words.length === 0) {
    return <div className="text-center py-10">
        <p className="text-gray-500 mb-4">You haven't learned any words yet.</p>
        <p className="text-gray-400 text-sm">
          Check back tomorrow for a new word!
        </p>
      </div>;
  }
  return <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Words You've Learned
        </h2>
        {words.length > 0 && <button onClick={onClearHistory} className="text-sm text-red-500 hover:text-red-700">
            Clear History
          </button>}
      </div>
      <div className="space-y-3">
        {words.map((word, index) => <div key={word.id} className={`p-4 rounded-lg ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'} border border-gray-100`}>
            <div className="flex justify-between">
              <h3 className="font-medium text-gray-900">{word.word}</h3>
              <span className="text-xs text-gray-500">{word.partOfSpeech}</span>
            </div>
            <p className="text-gray-700 text-sm mt-1">{word.definition}</p>
            <p className="text-gray-500 text-xs italic mt-2">{word.example}</p>
          </div>)}
      </div>
    </div>;
}