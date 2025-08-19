import React, { useEffect, useState } from 'react';
import { VolumeIcon, Volume2Icon, VolumeXIcon } from 'lucide-react';
import { Word } from '../data/wordDatabase';
interface WordCardProps {
  word: Word;
}
export function WordCard({
  word
}: WordCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [utterance, setUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  // Initialize speech synthesis on component mount
  useEffect(() => {
    // Check if speech synthesis is supported
    if (!window.speechSynthesis) {
      setSpeechSupported(false);
      return;
    }
    // Create a new utterance for this word
    const newUtterance = new SpeechSynthesisUtterance(word.word);
    // Set language to English
    newUtterance.lang = 'en-US';
    // Set rate slightly slower for clarity
    newUtterance.rate = 0.9;
    // Event handlers for speech synthesis
    newUtterance.onstart = () => setIsPlaying(true);
    newUtterance.onend = () => setIsPlaying(false);
    newUtterance.onerror = () => {
      setIsPlaying(false);
      setSpeechSupported(false);
    };
    setUtterance(newUtterance);
    // Cleanup
    return () => {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, [word]);
  const handlePronounce = () => {
    if (!speechSupported || !utterance) return;
    // Cancel any ongoing speech
    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
    }
    // Speak the word
    window.speechSynthesis.speak(utterance);
  };
  const cardBgColors = ['from-blue-50 to-indigo-100', 'from-purple-50 to-pink-100', 'from-amber-50 to-yellow-100', 'from-emerald-50 to-teal-100'];
  // Use the word's id to consistently select a background
  const bgColorClass = cardBgColors[word.id % cardBgColors.length];
  return <div className={`rounded-xl shadow-lg overflow-hidden bg-gradient-to-br ${bgColorClass} transition-all duration-300 hover:shadow-xl`}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">{word.word}</h2>
            <p className="text-gray-600 text-sm">
              {word.pronunciation} • {word.partOfSpeech}
            </p>
          </div>
          <button onClick={handlePronounce} disabled={!speechSupported} className={`p-2 rounded-full transition-colors ${!speechSupported ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : isPlaying ? 'bg-blue-100 text-blue-600' : 'bg-white/60 text-gray-600 hover:bg-white/80'}`} aria-label={speechSupported ? 'Pronounce word' : 'Pronunciation not available'} title={speechSupported ? 'Pronounce word' : 'Pronunciation not available in your browser'}>
            {!speechSupported ? <VolumeXIcon size={20} /> : isPlaying ? <Volume2Icon size={20} className="animate-pulse" /> : <VolumeIcon size={20} />}
          </button>
        </div>
        <div className="mb-4">
          <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-1">
            Definition
          </h3>
          <p className="text-gray-800">{word.definition}</p>
        </div>
        <div>
          <h3 className="text-sm uppercase tracking-wider text-gray-500 mb-1">
            Example
          </h3>
          <p className="text-gray-700 italic border-l-4 border-gray-300 pl-3 py-1">
            {word.example}
          </p>
        </div>
      </div>
    </div>;
}