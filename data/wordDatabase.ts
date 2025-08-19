export interface Word {
  id: number;
  word: string;
  pronunciation: string;
  definition: string;
  example: string;
  partOfSpeech: string;
}
export const wordDatabase: Word[] = [{
  id: 1,
  word: 'Serendipity',
  pronunciation: 'ser·en·dip·i·ty',
  definition: 'The occurrence and development of events by chance in a happy or beneficial way',
  example: 'The discovery of penicillin was a serendipity that changed modern medicine.',
  partOfSpeech: 'noun'
}, {
  id: 2,
  word: 'Ephemeral',
  pronunciation: 'e·phem·er·al',
  definition: 'Lasting for a very short time',
  example: 'The ephemeral beauty of cherry blossoms makes them all the more precious.',
  partOfSpeech: 'adjective'
}, {
  id: 3,
  word: 'Ubiquitous',
  pronunciation: 'u·biq·ui·tous',
  definition: 'Present, appearing, or found everywhere',
  example: 'Smartphones have become ubiquitous in modern society.',
  partOfSpeech: 'adjective'
}, {
  id: 4,
  word: 'Mellifluous',
  pronunciation: 'mel·lif·lu·ous',
  definition: 'Sweet or musical; pleasant to hear',
  example: 'The mellifluous tones of the cello filled the concert hall.',
  partOfSpeech: 'adjective'
}, {
  id: 5,
  word: 'Quintessential',
  pronunciation: 'quin·tes·sen·tial',
  definition: 'Representing the most perfect or typical example of a quality or class',
  example: 'The small café with outdoor seating was the quintessential Parisian experience.',
  partOfSpeech: 'adjective'
}, {
  id: 6,
  word: 'Perspicacious',
  pronunciation: 'per·spi·ca·cious',
  definition: 'Having a ready insight into and understanding of things',
  example: 'Her perspicacious analysis of the complex situation impressed everyone at the meeting.',
  partOfSpeech: 'adjective'
}, {
  id: 7,
  word: 'Sycophant',
  pronunciation: 'syc·o·phant',
  definition: 'A person who acts obsequiously toward someone important in order to gain advantage',
  example: 'He surrounded himself with sycophants who never challenged his ideas.',
  partOfSpeech: 'noun'
}, {
  id: 8,
  word: 'Juxtapose',
  pronunciation: 'jux·ta·pose',
  definition: 'To place or deal with close together for contrasting effect',
  example: 'The exhibition juxtaposes traditional and contemporary artistic styles.',
  partOfSpeech: 'verb'
}, {
  id: 9,
  word: 'Loquacious',
  pronunciation: 'lo·qua·cious',
  definition: 'Tending to talk a great deal; garrulous',
  example: 'The loquacious tour guide shared countless historical anecdotes during our walk.',
  partOfSpeech: 'adjective'
}, {
  id: 10,
  word: 'Paradigm',
  pronunciation: 'par·a·digm',
  definition: 'A typical example or pattern of something; a model',
  example: 'The discovery represented a new paradigm in scientific research.',
  partOfSpeech: 'noun'
}];