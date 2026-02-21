import React, { useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '@/context/HabitContext';
import { Colors } from '@/constants/Theme';
import { LinearGradient } from 'expo-linear-gradient';

const ProfileScreen = () => {
    const insets = useSafeAreaInsets();
    const { habits, getHabitStats } = useHabits();

    const bestStreak = useMemo(() => {
        let max = 0;
        habits.forEach(h => {
            const streak = getHabitStats(h.id).currentStreak;
            if (streak > max) max = streak;
        });
        return max;
    }, [habits, getHabitStats]);

    const completionRate = useMemo(() => {
        if (habits.length === 0) return 0;
        const totalCompletions = habits.reduce((acc, h) => acc + h.history.length, 0);
        // Conceptual rate: (total completions / (habits * 30 days)) * 100
        return Math.min(100, Math.round((totalCompletions / (habits.length * 30)) * 100));
    }, [habits]);

    const sections = [
        {
            title: 'Account',
            items: [
                { icon: 'person-outline', label: 'Personal Information', type: 'link' },
                { icon: 'notifications-outline', label: 'Notifications', type: 'switch', value: true },
                { icon: 'shield-checkmark-outline', label: 'Privacy & Security', type: 'link' },
            ]
        },
        {
            title: 'Preferences',
            items: [
                { icon: 'moon-outline', label: 'Dark Mode', type: 'switch', value: true },
                { icon: 'language-outline', label: 'Language', value: 'English', type: 'link' },
                { icon: 'color-palette-outline', label: 'Theme Color', value: 'Blue', type: 'link' },
            ]
        },
        {
            title: 'Support',
            items: [
                { icon: 'help-circle-outline', label: 'Help Center', type: 'link' },
                { icon: 'star-outline', label: 'Rate the App', type: 'link' },
                { icon: 'information-circle-outline', label: 'About', type: 'link' },
            ]
        }
    ];

    return (
        <LinearGradient colors={Colors.gradient} style={styles.container}>
            <ScrollView
                contentContainerStyle={[styles.content, { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100 }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Header */}
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={require('../../assets/images/favicon.png')}
                            style={styles.avatar}
                        />
                        <TouchableOpacity style={styles.editBadge}>
                            <Ionicons name="camera" size={16} color="#fff" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.name}>Alex Morgan</Text>
                    <Text style={styles.email}>alex.morgan@example.com</Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{habits.length}</Text>
                            <Text style={styles.statLabel}>Habits</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{bestStreak}</Text>
                            <Text style={styles.statLabel}>Best Streak</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{completionRate}%</Text>
                            <Text style={styles.statLabel}>Score</Text>
                        </View>
                    </View>
                </View>

                {/* Settings Sections */}
                {sections.map((section, idx) => (
                    <View key={idx} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <View style={styles.sectionCard}>
                            {section.items.map((item, itemIdx) => (
                                <View key={itemIdx}>
                                    <TouchableOpacity style={styles.itemRow} activeOpacity={0.7}>
                                        <View style={styles.itemIconContainer}>
                                            <Ionicons name={item.icon as any} size={20} color="#2196F3" />
                                        </View>
                                        <Text style={styles.itemLabel}>{item.label}</Text>
                                        <View style={styles.itemRight}>
                                            {item.type === 'switch' ? (
                                                <Switch
                                                    value={item.value as boolean}
                                                    trackColor={{ false: '#3e3e3e', true: '#2196F3' }}
                                                    thumbColor="#fff"
                                                />
                                            ) : (
                                                <View style={styles.linkContainer}>
                                                    {item.value && <Text style={styles.itemValue}>{item.value}</Text>}
                                                    <Ionicons name="chevron-forward" size={18} color="rgba(255,255,255,0.2)" />
                                                </View>
                                            )}
                                        </View>
                                    </TouchableOpacity>
                                    {itemIdx < section.items.length - 1 && <View style={styles.itemDivider} />}
                                </View>
                            ))}
                        </View>
                    </View>
                ))}

                <TouchableOpacity style={styles.logoutButton}>
                    <Ionicons name="log-out-outline" size={20} color="#FF5252" />
                    <Text style={styles.logoutText}>Sign Out</Text>
                </TouchableOpacity>
            </ScrollView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        paddingHorizontal: 20,
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 3,
        borderColor: 'rgba(33, 150, 243, 0.3)',
    },
    editBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#2196F3',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#1a1a2e',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    email: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        paddingVertical: 15,
        paddingHorizontal: 10,
        width: '100%',
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 12,
        marginTop: 2,
    },
    divider: {
        width: 1,
        height: 25,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    section: {
        marginBottom: 25,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: 'bold',
        color: 'rgba(255,255,255,0.3)',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 10,
        marginLeft: 5,
    },
    sectionCard: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.03)',
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    itemIconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    itemLabel: {
        flex: 1,
        fontSize: 16,
        color: '#fff',
    },
    itemRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    linkContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    itemValue: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.4)',
        marginRight: 8,
    },
    itemDivider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.03)',
        marginLeft: 67,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255, 82, 82, 0.1)',
        padding: 16,
        borderRadius: 20,
        marginTop: 10,
        marginBottom: 20,
    },
    logoutText: {
        color: '#FF5252',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
});

export default ProfileScreen;
