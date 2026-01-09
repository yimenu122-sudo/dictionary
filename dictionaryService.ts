
import { RAW_DICTIONARY } from './dictionaryData';
import { DictionaryData } from './types';

export const parseDictionary = (): DictionaryData => {
  const lines = RAW_DICTIONARY.split('\n');
  const geezToAmharic: Record<string, string[]> = {};
  const amharicToGeez: Record<string, string[]> = {};

  lines.forEach(line => {
    let cleanLine = line.trim();
    if (!cleanLine) return;

    // Remove Ethiopic sentence ender (፡፡)
    if (cleanLine.endsWith('፡፡')) {
      cleanLine = cleanLine.slice(0, -2).trim();
    }

    // Split by Ethiopic comma (፣)
    const parts = cleanLine.split('፣').map(p => p.trim()).filter(p => p.length > 0);

    if (parts.length < 2) return;

    const geezWord = parts[0];
    const amharicTranslations = parts.slice(1);

    // Add Geez -> Amharic mapping
    if (geezToAmharic[geezWord]) {
      geezToAmharic[geezWord] = [...new Set([...geezToAmharic[geezWord], ...amharicTranslations])];
    } else {
      geezToAmharic[geezWord] = amharicTranslations;
    }

    // Add Amharic -> Geez reverse mapping
    amharicTranslations.forEach(amharicWord => {
      if (amharicToGeez[amharicWord]) {
        if (!amharicToGeez[amharicWord].includes(geezWord)) {
          amharicToGeez[amharicWord].push(geezWord);
        }
      } else {
        amharicToGeez[amharicWord] = [geezWord];
      }
    });
  });

  return { geezToAmharic, amharicToGeez };
};

export const searchDictionary = (
  query: string,
  type: 'geez' | 'amharic',
  data: DictionaryData
): Record<string, string[]> => {
  if (!query.trim()) return {};

  const searchMap = type === 'geez' ? data.geezToAmharic : data.amharicToGeez;
  const results: Record<string, string[]> = {};

  Object.entries(searchMap).forEach(([word, translations]) => {
    if (word.toLowerCase().includes(query.toLowerCase())) {
      results[word] = translations;
    }
  });

  return results;
};
