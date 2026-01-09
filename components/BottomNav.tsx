import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Tab } from '../types';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  return (
    <View style={styles.navBar}>
      <NavItem
        label="መነሻ"
        icon="🏠"
        active={activeTab === Tab.HOME}
        onPress={() => onTabChange(Tab.HOME)}
      />
      <NavItem
        label="ፈልግ"
        icon="🔍"
        active={activeTab === Tab.SEARCH}
        onPress={() => onTabChange(Tab.SEARCH)}
      />
      <NavItem
        label="ካታሎግ"
        icon="📚"
        active={activeTab === Tab.CATALOG}
        onPress={() => onTabChange(Tab.CATALOG)}
      />
    </View>
  );
};

interface NavItemProps {
  label: string;
  icon: string;
  active: boolean;
  onPress: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ label, icon, active, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={styles.navItem}
    >
      <Text style={[styles.icon, active && styles.iconActive]}>{icon}</Text>
      <Text style={[styles.label, active && styles.labelActive]}>
        {label}
      </Text>
      {active && <View style={styles.activeDot} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: 'row',
    height: 80,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    justifyContent: 'space-around',
    paddingBottom: 20,
    elevation: 8,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
  },
  icon: {
    fontSize: 22,
    opacity: 0.5,
  },
  iconActive: {
    opacity: 1,
  },
  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94a3b8',
    marginTop: 4,
    fontFamily: 'Noto Sans Ethiopic',
    textTransform: 'uppercase',
  },
  labelActive: {
    color: '#2563eb',
  },
  activeDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#2563eb',
    marginTop: 4,
  },
});