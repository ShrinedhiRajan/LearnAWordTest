import { Word, wordDatabase } from '../data/wordDatabase';
const WORD_HISTORY_KEY = 'wordHistory';
const LAST_WORD_DATE_KEY = 'lastWordDate';
export function getWordHistory(): Word[] {
  const storedHistory = localStorage.getItem(WORD_HISTORY_KEY);
  return storedHistory ? JSON.parse(storedHistory) : [];
}
export function saveWordToHistory(word: Word): void {
  const history = getWordHistory();
  // Check if word already exists in history
  if (!history.some(w => w.id === word.id)) {
    const updatedHistory = [word, ...history];
    localStorage.setItem(WORD_HISTORY_KEY, JSON.stringify(updatedHistory));
  }
  // Update last word date
  localStorage.setItem(LAST_WORD_DATE_KEY, new Date().toISOString().split('T')[0]);
}
export function getWordOfTheDay(): Word {
  const history = getWordHistory();
  const historyIds = history.map(word => word.id);
  // Check if we need a new word today
  const today = new Date().toISOString().split('T')[0];
  const lastWordDate = localStorage.getItem(LAST_WORD_DATE_KEY);
  // If we already have a word for today and it's in history, return it
  if (lastWordDate === today && history.length > 0) {
    return history[0];
  }
  // Filter out words that are already in history
  const availableWords = wordDatabase.filter(word => !historyIds.includes(word.id));
  // If all words have been seen, reset and use the full database
  const wordsToChooseFrom = availableWords.length > 0 ? availableWords : wordDatabase;
  // Select a random word
  const randomIndex = Math.floor(Math.random() * wordsToChooseFrom.length);
  const selectedWord = wordsToChooseFrom[randomIndex];
  // Save to history
  saveWordToHistory(selectedWord);
  return selectedWord;
}
export function clearHistory(): void {
  localStorage.removeItem(WORD_HISTORY_KEY);
  localStorage.removeItem(LAST_WORD_DATE_KEY);
}