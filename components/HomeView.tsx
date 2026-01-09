
import React from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { Tab } from '../types';

interface HomeViewProps {
  stats: { geez: number; amharic: number };
  onNavigate: (tab: Tab) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ stats, onNavigate }) => {
  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.heroCard}>
        <Text style={styles.heroTitle}>እንኳን ደህና መጡ!</Text>
        <Text style={styles.heroSubtitle}>የግዕዝ እና የአማርኛ ቃላት ትርጉምን በፍጥነት እና ከመስመር ውጭ ይፈልጉ።</Text>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{stats.geez}</Text>
          <Text style={styles.statLabel}>ግዕዝ ቃላት</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>{stats.amharic}</Text>
          <Text style={styles.statLabel}>አማርኛ ቃላት</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>ፈጣን ተግባራት</Text>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => onNavigate(Tab.SEARCH)}
        activeOpacity={0.7}
      >
        <View style={[styles.iconCircle, { backgroundColor: '#dbeafe' }]}>
          <Text style={styles.iconText}>🔍</Text>
        </View>
        <View style={styles.actionTexts}>
          <Text style={styles.actionTitle}>ቃላት ፈልግ</Text>
          <Text style={styles.actionSubtitle}>ግዕዝ ወይም አማርኛ ቃል ይፈልጉ</Text>
        </View>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.actionButton}
        onPress={() => onNavigate(Tab.CATALOG)}
        activeOpacity={0.7}
      >
        <View style={[styles.iconCircle, { backgroundColor: '#dcfce7' }]}>
          <Text style={styles.iconText}>📚</Text>
        </View>
        <View style={styles.actionTexts}>
          <Text style={styles.actionTitle}>ሙሉ መዝገበ ቃላት</Text>
          <Text style={styles.actionSubtitle}>ሁሉንም ቃላት በአንድ ላይ ይመልከቱ</Text>
        </View>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 40,
  },
  heroCard: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#2563eb',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
      }
    }),
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Noto Sans Ethiopic',
    marginBottom: 8,
  },
  heroSubtitle: {
    color: '#dbeafe',
    fontSize: 16,
    fontFamily: 'Noto Sans Ethiopic',
    lineHeight: 24,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
    fontFamily: 'Noto Sans Ethiopic',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 16,
    fontFamily: 'Noto Sans Ethiopic',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  actionTexts: {
    flex: 1,
    marginLeft: 16,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    fontFamily: 'Noto Sans Ethiopic',
  },
  actionSubtitle: {
    fontSize: 12,
    color: '#94a3b8',
    fontFamily: 'Noto Sans Ethiopic',
  },
  arrow: {
    fontSize: 18,
    color: '#cbd5e1',
  },
});
