import React, { useEffect, useState } from 'react';
import { Word } from '../data/wordDatabase';
import { getWordHistory, clearHistory } from '../utils/wordUtils';
import { HistoryList } from '../components/HistoryList';
export function History() {
  const [words, setWords] = useState<Word[]>([]);
  useEffect(() => {
    setWords(getWordHistory());
  }, []);
  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear your word history?')) {
      clearHistory();
      setWords([]);
    }
  };
  return <div className="py-6">
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Your Word History
      </h1>
      <div className="max-w-md mx-auto">
        <HistoryList words={words} onClearHistory={handleClearHistory} />
      </div>
    </div>;
}