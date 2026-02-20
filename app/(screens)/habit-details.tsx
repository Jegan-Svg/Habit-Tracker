import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../../context/HabitContext';

const HabitDetailsScreen = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { habits } = useHabits();

    const habit = habits.find((h) => h.id === id);

    if (!habit) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: '#fff', fontSize: 18 }}>Habit not found</Text>
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
                    <Text style={{ color: '#2196F3', fontSize: 16, fontWeight: '600' }}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={28} color="#FFF" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Details</Text>
                <TouchableOpacity style={styles.menuButton}>
                    <MaterialIcons name="more-horiz" size={28} color="#FFF" />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
                showsVerticalScrollIndicator={false}
            >
                {/* Habit Info */}
                <View style={styles.habitInfoContainer}>
                    <View style={styles.imageWrapper}>
                        <Image
                            source={require('../../assets/images/Meditation.jpg')}
                            style={styles.habitImage}
                        />
                        <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(habit.category) }]}>
                            <Text style={styles.categoryBadgeText}>{habit.category}</Text>
                        </View>
                    </View>
                    <Text style={styles.habitTitle}>{habit.name}</Text>
                    <Text style={styles.habitFrequency}>{habit.meta}</Text>

                    <View style={styles.statsContainer}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>12 days</Text>
                            <Text style={styles.statLabel}>STREAK</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>84</Text>
                            <Text style={styles.statLabel}>TOTAL</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>92%</Text>
                            <Text style={styles.statLabel}>SUCCESS</Text>
                        </View>
                    </View>
                </View>

                {/* Last 7 Days Activity */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Last 7 Days</Text>
                    <View style={styles.activityCard}>
                        <View style={styles.activityHeader}>
                            <View>
                                <Text style={styles.activityScoreValue}>85%</Text>
                                <Text style={styles.activityScoreLabel}>Activity Score</Text>
                            </View>
                            <View style={styles.activityLegend}>
                                <Text style={styles.activityScoreChange}>+5% this week</Text>
                            </View>
                        </View>

                        <View style={styles.barChartContainer}>
                            {[40, 60, 45, 80, 55, 90, 85].map((h, i) => (
                                <View key={i} style={styles.barWrapper}>
                                    <View style={[styles.bar, { height: h }]} />
                                    <Text style={styles.barLabel}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</Text>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity style={styles.checkinButton}>
                            <Ionicons name="checkmark-circle" size={22} color="#FFF" />
                            <Text style={styles.checkinButtonText}>Check-in Today</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Focus Areas */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Focus Areas</Text>
                    <View style={styles.focusList}>
                        <FocusItem
                            title="Consistency"
                            desc="Keep your streak alive"
                            completed={true}
                        />
                        <FocusItem
                            title="Mindfulness"
                            desc="Stay present during habit"
                            completed={false}
                        />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const FocusItem = ({ title, desc, completed }: { title: string, desc: string, completed: boolean }) => (
    <TouchableOpacity style={styles.focusAreaItem}>
        <Ionicons
            name={completed ? "checkmark-circle" : "radio-button-off"}
            size={24}
            color={completed ? "#4CAF50" : "rgba(255,255,255,0.2)"}
        />
        <View style={styles.focusAreaTextContent}>
            <Text style={styles.focusAreaTitle}>{title}</Text>
            <Text style={styles.focusAreaDescription}>{desc}</Text>
        </View>
    </TouchableOpacity>
);

const getCategoryColor = (category: string) => {
    switch (category?.toUpperCase()) {
        case 'HEALTH': return '#4CAF50';
        case 'WORK': return '#FF9800';
        case 'MIND': return '#9C27B0';
        case 'SOCIAL': return '#2196F3';
        case 'FINANCE': return '#FFD700';
        default: return '#607D8B';
    }
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a2e',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 15,
    },
    backButton: {
        padding: 8,
    },
    headerTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    menuButton: {
        padding: 8,
    },
    scrollView: {
        flex: 1,
    },
    habitInfoContainer: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    imageWrapper: {
        position: 'relative',
        marginBottom: 20,
    },
    habitImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    categoryBadge: {
        position: 'absolute',
        bottom: -5,
        alignSelf: 'center',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#1a1a2e',
    },
    categoryBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    habitTitle: {
        color: '#FFF',
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    habitFrequency: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 16,
        marginBottom: 25,
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingHorizontal: 20,
    },
    statCard: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        width: '30%',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    statValue: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
    },
    statLabel: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 4,
    },
    sectionContainer: {
        paddingHorizontal: 20,
        marginTop: 30,
    },
    sectionTitle: {
        color: '#FFF',
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    activityCard: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    activityHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    activityLegend: {
        paddingTop: 4,
    },
    activityScoreValue: {
        color: '#2196F3',
        fontSize: 32,
        fontWeight: 'bold',
    },
    activityScoreLabel: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 14,
    },
    activityScoreChange: {
        color: '#4CAF50',
        fontSize: 13,
        fontWeight: '600',
    },
    barChartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 100,
        marginBottom: 20,
        paddingHorizontal: 5,
    },
    barWrapper: {
        alignItems: 'center',
    },
    bar: {
        width: 12,
        backgroundColor: '#2196F3',
        borderRadius: 6,
        opacity: 0.8,
    },
    barLabel: {
        color: 'rgba(255,255,255,0.3)',
        fontSize: 10,
        marginTop: 8,
        fontWeight: 'bold',
    },
    checkinButton: {
        backgroundColor: '#2196F3',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 16,
        marginTop: 10,
    },
    checkinButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    focusList: {
        gap: 12,
    },
    focusAreaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.03)',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.03)',
    },
    focusAreaTextContent: {
        marginLeft: 15,
    },
    focusAreaTitle: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    focusAreaDescription: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 13,
        marginTop: 2,
    },
});

export default HabitDetailsScreen;
