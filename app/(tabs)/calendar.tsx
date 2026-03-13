import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';
import { useHabits } from '@/context/HabitContext';
import { CategoryStyles } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

dayjs.extend(weekday);
dayjs.extend(localeData);

const CalendarScreen = () => {
    const { habits, getHabitStats } = useHabits();
    const { colors } = useTheme();
    const [currentMonth, setCurrentMonth] = useState(dayjs());

    const styles = useMemo(() => getStyles(colors), [colors]);

    const renderHeader = () => (
        <View style={styles.header}>
            <TouchableOpacity onPress={() => { }}>
                <Ionicons name="arrow-back" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Calendar History</Text>
            <TouchableOpacity onPress={() => { }}>
                <Ionicons name="search" size={24} color={colors.text} />
            </TouchableOpacity>
        </View>
    );

    const renderMonthNavigation = () => (
        <View style={styles.monthNavContainer}>
            <TouchableOpacity onPress={() => setCurrentMonth(currentMonth.subtract(1, 'month'))}>
                <Ionicons name="chevron-back" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={styles.monthText}>{currentMonth.format('MMMM YYYY')}</Text>
            <TouchableOpacity onPress={() => setCurrentMonth(currentMonth.add(1, 'month'))}>
                <Ionicons name="chevron-forward" size={24} color={colors.text} />
            </TouchableOpacity>
        </View>
    );

    const renderDayNames = () => {
        const weekDays = dayjs.localeData().weekdaysMin();
        return (
            <View style={styles.dayNamesContainer}>
                {weekDays.map((day, index) => (
                    <Text key={index} style={styles.dayNameText}>{day}</Text>
                ))}
            </View>
        );
    };

    const calendarDates = useMemo(() => {
        const startOfMonth = currentMonth.startOf('month');
        const endOfMonth = currentMonth.endOf('month');
        const startOfCalendar = startOfMonth.weekday(0);
        const endOfCalendar = endOfMonth.weekday(6);

        const dates = [];
        let day = startOfCalendar;

        while (day.isBefore(endOfCalendar) || day.isSame(endOfCalendar)) {
            dates.push(day);
            day = day.add(1, 'day');
        }
        return dates;
    }, [currentMonth]);

    const renderDates = () => {
        return (
            <View style={styles.calendarGrid}>
                {calendarDates.map((date, index) => {
                    const dateStr = date.format('YYYY-MM-DD');
                    const isCurrentMonth = date.month() === currentMonth.month();
                    const isToday = date.isSame(dayjs(), 'day');

                    const completedHabits = habits.filter(h => h.history.includes(dateStr));

                    return (
                        <TouchableOpacity key={index} style={styles.dateCell} activeOpacity={0.7}>
                            <View style={[styles.dateTextContainer, isToday && styles.todayContainer]}>
                                <Text style={[
                                    styles.dateText,
                                    !isCurrentMonth && styles.otherMonthText,
                                    isToday && styles.todayText
                                ]}>
                                    {date.date()}
                                </Text>
                            </View>
                            <View style={styles.habitDotsContainer}>
                                {completedHabits.slice(0, 4).map((h) => (
                                    <View
                                        key={h.id}
                                        style={[
                                            styles.habitDot,
                                            { backgroundColor: CategoryStyles[h.category as keyof typeof CategoryStyles]?.color || colors.primary }
                                        ]}
                                    />
                                ))}
                            </View>
                        </TouchableOpacity>
                    );
                })}
            </View>
        );
    };

    const renderActivityLegend = () => (
        <View style={styles.activityLegendContainer}>
            <Text style={styles.legendTitle}>ACTIVITY LEGEND</Text>
            <View style={styles.legendItemsContainer}>
                {Object.entries(CategoryStyles).slice(0, 4).map(([key, style]) => (
                    <View key={key} style={styles.legendItem}>
                        <View style={[styles.legendDot, { backgroundColor: style.color }]} />
                        <Text style={styles.legendText}>{key.charAt(0) + key.slice(1).toLowerCase()}</Text>
                    </View>
                ))}
            </View>
        </View>
    );

    const bestStreak = useMemo(() => {
        let maxStreak = 0;
        habits.forEach(h => {
            const streak = getHabitStats(h.id).currentStreak;
            if (streak > maxStreak) {
                maxStreak = streak;
            }
        });
        return { streak: maxStreak };
    }, [habits, getHabitStats]);

    const completedToday = habits.filter(h => h.completed).length;

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
                {renderHeader()}
                <View style={styles.monthSummary}>
                    <Text style={styles.monthSummaryTitle}>{currentMonth.format('MMMM YYYY')}</Text>
                    <Text style={styles.monthSummaryText}>
                        {habits.length > 0
                            ? `Keep going! Your best streak is ${bestStreak.streak} days.`
                            : 'Add habits to track your progress.'}
                    </Text>
                </View>
                {renderMonthNavigation()}
                {renderDayNames()}
                {renderDates()}
                {renderActivityLegend()}

                <View style={styles.bestStreakContainer}>
                    <Ionicons name="flame" size={32} color={colors.warning} />
                    <View style={styles.streakDetails}>
                        <Text style={styles.bestStreakTitle}>Today&apos;s Status</Text>
                        <Text style={styles.bestStreakText}>
                            {completedToday}/{habits.length} habits completed today.
                        </Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const getStyles = (colors: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    headerTitle: {
        color: colors.text,
        fontSize: 20,
        fontWeight: 'bold',
    },
    monthSummary: {
        marginTop: 20,
        marginBottom: 20,
    },
    monthSummaryTitle: {
        color: colors.text,
        fontSize: 24,
        fontWeight: 'bold',
    },
    monthSummaryText: {
        color: colors.textSecondary,
        fontSize: 14,
        marginTop: 4,
    },
    monthNavContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 12,
        paddingHorizontal: 15,
        paddingVertical: 12,
        marginBottom: 15,
    },
    monthText: {
        color: colors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    dayNamesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    dayNameText: {
        color: colors.textMuted,
        fontSize: 14,
        width: '14%',
        textAlign: 'center',
        fontWeight: '600',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
    },
    dateCell: {
        width: '14%',
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 4,
    },
    dateTextContainer: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 16,
    },
    todayContainer: {
        backgroundColor: colors.primary,
    },
    dateText: {
        color: colors.text,
        fontSize: 16,
        fontWeight: '500',
    },
    todayText: {
        color: '#fff', // specifically white for today to contrast with primary bg
        fontWeight: '900',
    },
    otherMonthText: {
        color: colors.textMuted,
    },
    habitDotsContainer: {
        flexDirection: 'row',
        marginTop: 4,
        minHeight: 6,
    },
    habitDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        marginHorizontal: 1,
    },
    activityLegendContainer: {
        marginTop: 30,
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 15,
    },
    legendTitle: {
        color: colors.textMuted,
        fontSize: 11,
        fontWeight: '700',
        marginBottom: 12,
        letterSpacing: 1,
    },
    legendItemsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        width: '45%',
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    legendText: {
        color: colors.text,
        fontSize: 13,
    },
    bestStreakContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 12,
        padding: 16,
        marginTop: 20,
    },
    streakDetails: {
        flex: 1,
        marginLeft: 16,
    },
    bestStreakTitle: {
        color: colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    bestStreakText: {
        color: colors.textSecondary,
        fontSize: 13,
    },
});

export default CalendarScreen;
