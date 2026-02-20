import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// --- Types ---
interface UserProfile {
    name: string;
    joinYear: number;
    avatarUrl: any; // Using require() for local assets, string for remote
    tier: string;
}

interface UserPreferences {
    theme: 'Dark' | 'Light' | 'System';
    remindersEnabled: boolean;
}

// --- Mock Data ---
const MOCK_USER_PROFILE: UserProfile = {
    name: 'Alex Rivera',
    joinYear: 2023,
    avatarUrl: require('../../assets/images/favicon.png'), // Placeholder
    tier: 'Habit Master',
};

// --- Components ---

const SettingsScreen = () => {
    const router = useRouter();

    // --- State ---
    const [preferences, setPreferences] = useState<UserPreferences>({
        theme: 'Dark',
        remindersEnabled: false,
    });

    // --- Derived Values ---
    const userSubtitle = useMemo(() => {
        return `${MOCK_USER_PROFILE.tier} since ${MOCK_USER_PROFILE.joinYear}`;
    }, []);

    const exportFormats = useMemo(() => ['CSV', 'JSON'], []);

    // --- Handlers ---
    const toggleReminders = () => {
        setPreferences(prev => ({ ...prev, remindersEnabled: !prev.remindersEnabled }));
    };

    const handleSignOut = () => {
        Alert.alert(
            "Sign Out",
            "Are you sure you want to sign out?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Sign Out",
                    style: "destructive",
                    onPress: () => {
                        // Reset state or clear tokens here in a real app
                        router.replace('/(auth)/login');
                    }
                }
            ]
        );
    };

    const navigateTo = (path: string) => {
        // Placeholder navigation logic
        console.log(`Navigating to ${path}`);
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={styles.headerRightPlaceholder} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                {/* User Profile */}
                <View style={styles.profileSection}>
                    <View style={styles.avatarContainer}>
                        <Image source={MOCK_USER_PROFILE.avatarUrl} style={styles.avatar} />
                    </View>
                    <Text style={styles.userName}>{MOCK_USER_PROFILE.name}</Text>
                    <Text style={styles.userSubtitle}>{userSubtitle}</Text>
                </View>

                {/* Personalization */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Personalization</Text>

                    <TouchableOpacity style={styles.settingRow} onPress={() => navigateTo('theme')}>
                        <View style={styles.settingLeft}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="moon" size={20} color="#fff" />
                            </View>
                            <Text style={styles.settingLabel}>Theme</Text>
                        </View>
                        <View style={styles.settingRight}>
                            <Text style={styles.settingValue}>{preferences.theme}</Text>
                            <Ionicons name="chevron-forward" size={20} color="#556" />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.settingRow}>
                        <View style={styles.settingLeft}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="notifications" size={20} color="#fff" />
                            </View>
                            <Text style={styles.settingLabel}>Reminders</Text>
                        </View>
                        <Switch
                            trackColor={{ false: "#3e3e3e", true: "#4facfe" }}
                            thumbColor={preferences.remindersEnabled ? "#fff" : "#f4f3f4"}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={toggleReminders}
                            value={preferences.remindersEnabled}
                        />
                    </View>
                </View>

                {/* Data & Privacy */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Data & Privacy</Text>

                    <TouchableOpacity style={styles.settingRow} onPress={() => navigateTo('export')}>
                        <View style={styles.settingLeft}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="share-outline" size={20} color="#fff" />
                            </View>
                            <Text style={styles.settingLabel}>Export Data</Text>
                        </View>
                        <View style={styles.settingRight}>
                            <Text style={styles.settingValue}>{exportFormats.join(', ')}</Text>
                            <Ionicons name="chevron-forward" size={20} color="#556" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingRow} onPress={() => navigateTo('privacy')}>
                        <View style={styles.settingLeft}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="lock-closed" size={20} color="#fff" />
                            </View>
                            <Text style={styles.settingLabel}>Privacy</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#556" />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.settingRow} onPress={() => navigateTo('backup')}>
                        <View style={styles.settingLeft}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="cloud-upload" size={20} color="#fff" />
                            </View>
                            <Text style={styles.settingLabel}>Backup</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#556" />
                    </TouchableOpacity>
                </View>

                {/* Sign Out */}
                <View style={styles.footerContainer}>
                    <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
                        <Text style={styles.signOutText}>Sign Out</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </View>
    );
};

export default SettingsScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A1C3C',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.05)',
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },
    headerRightPlaceholder: {
        width: 34,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    profileSection: {
        alignItems: 'center',
        paddingVertical: 30,
        marginBottom: 10,
    },
    avatarContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FFD580', // Fallback color
        overflow: 'hidden',
        marginBottom: 15,
        borderWidth: 3,
        borderColor: '#162544',
    },
    avatar: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 5,
    },
    userSubtitle: {
        fontSize: 14,
        color: '#889eb5',
    },
    sectionContainer: {
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 15,
    },
    settingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
        marginBottom: 5,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    settingLabel: {
        fontSize: 16,
        color: '#e0e0e0',
    },
    settingRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingValue: {
        fontSize: 14,
        color: '#889eb5',
        marginRight: 10,
    },
    footerContainer: {
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 20,
    },
    signOutButton: {
        backgroundColor: 'rgba(255, 82, 82, 0.1)', // Red tint
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 82, 82, 0.3)',
    },
    signOutText: {
        color: '#FF5252',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
