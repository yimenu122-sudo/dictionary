import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';
import { DictionaryData } from '../types';

interface CatalogViewProps {
  data: DictionaryData;
}

export const CatalogView: React.FC<CatalogViewProps> = ({ data }) => {
  const [activeSection, setActiveSection] = useState<'geez' | 'amharic'>('geez');

  const currentList: [string, string[]][] = activeSection === 'geez'
    ? Object.entries(data.geezToAmharic)
    : Object.entries(data.amharicToGeez);

  return (
    <View style={styles.container}>
      <View style={styles.selectorWrapper}>
        <View style={styles.selector}>
          <TouchableOpacity
            onPress={() => setActiveSection('geez')}
            style={[styles.tab, activeSection === 'geez' && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeSection === 'geez' && styles.tabTextActive]}>ግዕዝ ቃላት</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveSection('amharic')}
            style={[styles.tab, activeSection === 'amharic' && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeSection === 'amharic' && styles.tabTextActive]}>አማርኛ ቃላት</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={currentList}
        keyExtractor={(item) => item[0]}
        contentContainerStyle={styles.list}
        renderItem={({ item: [word, translations] }) => (
          <View style={styles.item}>
            <Text style={styles.word}>{word}</Text>
            <Text style={styles.translations}>{translations.join(' ፣ ')}</Text>
          </View>
        )}
        initialNumToRender={20}
        windowSize={10}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  selectorWrapper: {
    padding: 16,
    backgroundColor: '#ffffff',
  },
  selector: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    padding: 4,
    borderRadius: 12,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#2563eb',
  },
  tabText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#64748b',
    fontFamily: 'Noto Sans Ethiopic',
  },
  tabTextActive: {
    color: '#ffffff',
  },
  list: {
    backgroundColor: '#ffffff',
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  word: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e40af',
    marginBottom: 4,
    fontFamily: 'Noto Sans Ethiopic',
  },
  translations: {
    fontSize: 14,
    color: '#475569',
    fontFamily: 'Noto Sans Ethiopic',
    lineHeight: 20,
  },
});