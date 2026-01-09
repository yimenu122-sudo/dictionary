import React, { useState, useMemo } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, FlatList } from 'react-native';
import { DictionaryData, SearchType } from '../types';
import { searchDictionary } from '../dictionaryService';

interface SearchViewProps {
  data: DictionaryData;
}

export const SearchView: React.FC<SearchViewProps> = ({ data }) => {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<SearchType>('geez');

  const results = useMemo(() => {
    return searchDictionary(query, searchType, data);
  }, [query, searchType, data]);

  const resultEntries = Object.entries(results);

  return (
    <View style={styles.container}>
      <View style={styles.searchHeader}>
        <View style={styles.toggleContainer}>
          <View style={styles.toggleRow}>
            <TouchableOpacity
              onPress={() => setSearchType('geez')}
              style={[styles.toggleButton, searchType === 'geez' && styles.toggleActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, searchType === 'geez' && styles.toggleTextActive]}>ግዕዝ → አማርኛ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSearchType('amharic')}
              style={[styles.toggleButton, searchType === 'amharic' && styles.toggleActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.toggleText, searchType === 'amharic' && styles.toggleTextActive]}>አማርኛ → ግዕዝ</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.input}
            placeholder={`${searchType === 'geez' ? 'ግዕዝ' : 'አማርኛ'} ቃል ያስገቡ...`}
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            placeholderTextColor="#94a3b8"
            clearButtonMode="while-editing"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')} style={styles.clearButton}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <FlatList
        data={resultEntries}
        keyExtractor={(item) => item[0]}
        contentContainerStyle={styles.listContent}
        maxToRenderPerBatch={10}
        windowSize={5}
        removeClippedSubviews={true}
        renderItem={({ item: [word, translations] }) => (
          <View style={styles.card}>
            <Text style={styles.wordTitle}>{word}</Text>
            <View style={styles.chipRow}>
              {(translations as string[]).map((t, idx) => (
                <View key={idx} style={styles.chip}>
                  <Text style={styles.chipText}>{t}</Text>
                </View>
              ))}
            </View>
          </View>
        )}
        ListEmptyComponent={
          query ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyIcon}>🏜️</Text>
              <Text style={styles.emptyText}>ቃሉ አልተገኘም</Text>
            </View>
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>ለመፈለግ ቃል ማስገባት ይጀምሩ</Text>
            </View>
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchHeader: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  toggleContainer: {
    marginBottom: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 12,
    padding: 4,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  toggleActive: {
    backgroundColor: '#2563eb',
  },
  toggleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748b',
    fontFamily: 'Noto Sans Ethiopic',
  },
  toggleTextActive: {
    color: '#ffffff',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1e293b',
    fontFamily: 'Noto Sans Ethiopic',
    outlineStyle: 'none', // For web focus ring removal
  } as any,
  clearButton: {
    padding: 4,
  },
  clearIcon: {
    fontSize: 16,
    color: '#94a3b8',
    fontWeight: 'bold',
  },
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    // Shadow for elevation effect
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  wordTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e40af',
    marginBottom: 10,
    fontFamily: 'Noto Sans Ethiopic',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#eff6ff',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  chipText: {
    fontSize: 14,
    color: '#1e40af',
    fontFamily: 'Noto Sans Ethiopic',
  },
  emptyContainer: {
    paddingTop: 100,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#94a3b8',
    fontFamily: 'Noto Sans Ethiopic',
    textAlign: 'center',
  },
});