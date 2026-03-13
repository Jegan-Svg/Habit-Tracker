import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '@/context/HabitContext';
import { CategoryStyles } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

const HabitDetailsScreen = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { habits, getHabitStats, toggleHabit } = useHabits();
    const { colors } = useTheme();

    const styles = useMemo(() => getStyles(colors), [colors]);

    const habit = habits.find((h) => h.id === id);
    const stats = habit ? getHabitStats(habit.id) : { currentStreak: 0, totalCompletions: 0 };

    if (!habit) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: colors.text, fontSize: 18 }}>Habit not found</Text>
                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
                    <Text style={{ color: colors.primary, fontSize: 16, fontWeight: '600' }}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const { color } = CategoryStyles[habit.category as keyof typeof CategoryStyles] || { color: colors.primary };

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={28} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Details</Text>
                <TouchableOpacity style={styles.menuButton}>
                    <MaterialIcons name="more-horiz" size={28} color={colors.text} />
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
                            source={require('../../assets/images/favicon.png')}
                            style={styles.habitImage}
                        />
                        <View style={[styles.categoryBadge, { backgroundColor: color }]}>
                            <Text style={styles.categoryBadgeText}>{habit.category}</Text>
                        </View>
                    </View>
                    <Text style={styles.habitTitle}>{habit.name}</Text>
                    <Text style={styles.habitFrequency}>{habit.meta}</Text>

                    <View style={styles.statsContainer}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{stats.currentStreak} days</Text>
                            <Text style={styles.statLabel}>STREAK</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{stats.totalCompletions}</Text>
                            <Text style={styles.statLabel}>TOTAL</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>{habit.completed ? 'Done!' : 'Todo'}</Text>
                            <Text style={styles.statLabel}>STATUS</Text>
                        </View>
                    </View>
                </View>

                {/* Activity Summary */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Activity Summary</Text>
                    <View style={styles.activityCard}>
                        <View style={styles.activityHeader}>
                            <View>
                                <Text style={[styles.activityScoreValue, { color }]}>{stats.totalCompletions}</Text>
                                <Text style={styles.activityScoreLabel}>Lifetime Completions</Text>
                            </View>
                            <View style={styles.activityLegend}>
                                <Text style={styles.activityScoreChange}>Level Up Ready!</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={[styles.checkinButton, { backgroundColor: habit.completed ? colors.success : colors.primary }]}
                            onPress={() => toggleHabit(habit.id)}
                        >
                            <Ionicons name={habit.completed ? "checkmark-circle" : "radio-button-off"} size={22} color="#FFF" />
                            <Text style={styles.checkinButtonText}>
                                {habit.completed ? 'Completed for Today' : 'Mark as Done'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Insights */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Insights</Text>
                    <View style={styles.focusList}>
                        <FocusItem
                            title="Consistency"
                            desc={stats.currentStreak > 0 ? `You have a ${stats.currentStreak} day streak!` : "Start your streak today!"}
                            completed={stats.currentStreak > 0}
                            colors={colors}
                            styles={styles}
                        />
                        <FocusItem
                            title="Dedication"
                            desc={`You've completed this ${stats.totalCompletions} times.`}
                            completed={stats.totalCompletions > 5}
                            colors={colors}
                            styles={styles}
                        />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const FocusItem = ({ title, desc, completed, colors, styles }: { title: string, desc: string, completed: boolean, colors: any, styles: any }) => (
    <TouchableOpacity style={styles.focusAreaItem}>
        <Ionicons
            name={completed ? "checkmark-circle" : "radio-button-off"}
            size={24}
            color={completed ? colors.success : colors.textMuted}
        />
        <View style={styles.focusAreaTextContent}>
            <Text style={styles.focusAreaTitle}>{title}</Text>
            <Text style={styles.focusAreaDescription}>{desc}</Text>
        </View>
    </TouchableOpacity>
);

const getStyles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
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
        color: colors.text,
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
        borderColor: colors.background,
    },
    categoryBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: 'bold',
    },
    habitTitle: {
        color: colors.text,
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    habitFrequency: {
        color: colors.textSecondary,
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
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        width: '30%',
        borderWidth: 1,
        borderColor: colors.background,
    },
    statValue: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    statLabel: {
        color: colors.textSecondary,
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 4,
    },
    sectionContainer: {
        paddingHorizontal: 20,
        marginTop: 30,
    },
    sectionTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
    },
    activityCard: {
        backgroundColor: colors.surface,
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: colors.background,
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
        fontSize: 32,
        fontWeight: 'bold',
    },
    activityScoreLabel: {
        color: colors.textSecondary,
        fontSize: 14,
    },
    activityScoreChange: {
        color: colors.success,
        fontSize: 13,
        fontWeight: '600',
    },
    checkinButton: {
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
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: colors.background,
    },
    focusAreaTextContent: {
        marginLeft: 15,
    },
    focusAreaTitle: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '600',
    },
    focusAreaDescription: {
        color: colors.textSecondary,
        fontSize: 13,
        marginTop: 2,
    },
});

export default HabitDetailsScreen;
