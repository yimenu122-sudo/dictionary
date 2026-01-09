
import React, { useState, useEffect, useMemo } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet, View, ActivityIndicator, Text, StatusBar, Platform } from 'react-native';
import { Tab, DictionaryData } from './types';
import { parseDictionary } from './dictionaryService';
import { HomeView } from './components/HomeView';
import { SearchView } from './components/SearchView';
import { CatalogView } from './components/CatalogView';
import { BottomNav } from './components/BottomNav';

export default function App() {
    const [activeTab, setActiveTab] = useState<Tab>(Tab.HOME);
    const [dictionaryData, setDictionaryData] = useState<DictionaryData | null>(null);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        // Load dictionary data immediately
        const data = parseDictionary();
        setDictionaryData(data);

        // Smooth transition into the app
        const timer = setTimeout(() => setIsReady(true), 300);
        return () => clearTimeout(timer);
    }, []);

    const stats = useMemo(() => {
        if (!dictionaryData) return { geez: 0, amharic: 0 };
        return {
            geez: Object.keys(dictionaryData.geezToAmharic).length,
            amharic: Object.keys(dictionaryData.amharicToGeez).length
        };
    }, [dictionaryData]);

    if (!isReady || !dictionaryData) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#1e40af" />
                <Text style={styles.loadingText}>መረጃ በመጫን ላይ...</Text>
            </View>
        );
    }

    return (
        <SafeAreaProvider>
            <View style={styles.wrapper}>
                <SafeAreaView style={styles.container}>
                    <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>ግዕዝ-አማርኛ መዝገበ ቃላት</Text>
                    </View>

                    <View style={styles.content}>
                        {activeTab === Tab.HOME && <HomeView stats={stats} onNavigate={setActiveTab} />}
                        {activeTab === Tab.SEARCH && <SearchView data={dictionaryData} />}
                        {activeTab === Tab.CATALOG && <CatalogView data={dictionaryData} />}
                    </View>

                    <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
                </SafeAreaView>
            </View>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: '#f1f5f9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
        width: '100%',
        // Professional max-width for web screens to maintain mobile aspect ratio
        maxWidth: Platform.OS === 'web' ? 450 : '100%',
        ...Platform.select({
            web: {
                height: '100%',
                boxShadow: '0 0 20px rgba(0,0,0,0.1)',
            }
        }),
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
        color: '#64748b',
        fontFamily: 'Noto Sans Ethiopic',
        fontWeight: '500',
    },
    header: {
        height: 64,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        paddingTop: Platform.OS === 'android' ? 24 : 0,
        zIndex: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1e3a8a',
        fontFamily: 'Noto Sans Ethiopic',
    },
    content: {
        flex: 1,
    },
});
