import React, { useEffect, useState } from 'react';
import { Word } from '../data/wordDatabase';
import { getWordOfTheDay } from '../utils/wordUtils';
import { WordCard } from '../components/WordCard';
export function Home() {
  const [wordOfTheDay, setWordOfTheDay] = useState<Word | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Simulate loading delay for better UX
    const timer = setTimeout(() => {
      setWordOfTheDay(getWordOfTheDay());
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);
  if (loading) {
    return <div className="h-full flex items-center justify-center py-12">
        <div className="animate-pulse text-gray-400">
          Loading word of the day...
        </div>
      </div>;
  }
  return <div className="py-6">
      <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
        Word of the Day
      </h1>
      <div className="max-w-md mx-auto">
        {wordOfTheDay && <WordCard word={wordOfTheDay} />}
      </div>
      <p className="text-center text-gray-500 text-sm mt-6">
        Expand your vocabulary one word at a time
      </p>
    </div>;
}