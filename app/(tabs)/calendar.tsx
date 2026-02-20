import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import dayjs from 'dayjs';
import weekday from 'dayjs/plugin/weekday';
import localeData from 'dayjs/plugin/localeData';

dayjs.extend(weekday);
dayjs.extend(localeData);

const CalendarScreen = () => {
    const [currentMonth, setCurrentMonth] = useState(dayjs());

    const renderHeader = () => (
        <View style={styles.header}>
            <TouchableOpacity onPress={() => { }}>
                <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Calendar History</Text>
            <TouchableOpacity onPress={() => { }}>
                <Ionicons name="search" size={24} color="white" />
            </TouchableOpacity>
        </View>
    );

    const renderMonthNavigation = () => (
        <View style={styles.monthNavContainer}>
            <TouchableOpacity onPress={() => setCurrentMonth(currentMonth.subtract(1, 'month'))}>
                <Ionicons name="chevron-back" size={24} color="white" />
            </TouchableOpacity>
            <Text style={styles.monthText}>{currentMonth.format('MMMM YYYY')}</Text>
            <TouchableOpacity onPress={() => setCurrentMonth(currentMonth.add(1, 'month'))}>
                <Ionicons name="chevron-forward" size={24} color="white" />
            </TouchableOpacity>
        </View>
    );

    const renderDayNames = () => {
        const weekDays = dayjs.localeData().weekdaysMin(); // Get abbreviated day names
        // Rearrange to start with Sunday if necessary (dayjs defaults might vary)
        const days = [weekDays[0], ...weekDays.slice(1)]; // Assuming Sunday is the first day
        return (
            <View style={styles.dayNamesContainer}>
                {days.map((day, index) => (
                    <Text key={index} style={styles.dayNameText}>{day}</Text>
                ))}
            </View>
        );
    };

    const renderDates = () => {
        const startOfMonth = currentMonth.startOf('month');
        const endOfMonth = currentMonth.endOf('month');
        const startOfCalendar = startOfMonth.weekday(0); // Start on Sunday
        const endOfCalendar = endOfMonth.weekday(6);   // End on Saturday

        const calendarDates = [];
        let day = startOfCalendar;

        while (day.isBefore(endOfCalendar) || day.isSame(endOfCalendar)) {
            calendarDates.push(day);
            day = day.add(1, 'day');
        }

        return (
            <View style={styles.calendarGrid}>
                {calendarDates.map((date, index) => {
                    const isCurrentMonth = date.month() === currentMonth.month();
                    // Placeholder for habit completion dots
                    const habitDots = [];
                    if (date.date() === 5) {
                        habitDots.push(<View key="prod" style={[styles.habitDot, { backgroundColor: '#4CAF50' }]} />);
                        habitDots.push(<View key="well" style={[styles.habitDot, { backgroundColor: '#2196F3' }]} />);
                        habitDots.push(<View key="fit" style={[styles.habitDot, { backgroundColor: '#FF9800' }]} />);
                    }
                    if (date.date() === 1 || date.date() === 8 || date.date() === 15) {
                        habitDots.push(<View key="prod" style={[styles.habitDot, { backgroundColor: '#2196F3' }]} />);
                    }
                    if (date.date() === 2 || date.date() === 9 || date.date() === 16) {
                        habitDots.push(<View key="well" style={[styles.habitDot, { backgroundColor: '#FF9800' }]} />);
                    }
                    if (date.date() === 3 || date.date() === 10 || date.date() === 17) {
                        habitDots.push(<View key="fit" style={[styles.habitDot, { backgroundColor: '#4CAF50' }]} />);
                    }
                    if (date.date() === 4 || date.date() === 11 || date.date() === 18) {
                        habitDots.push(<View key="social" style={[styles.habitDot, { backgroundColor: '#9C27B0' }]} />);
                    }

                    return (
                        <TouchableOpacity key={index} style={styles.dateCell} onPress={() => { }}>
                            <Text style={[styles.dateText, !isCurrentMonth && styles.otherMonthText]}>
                                {date.date()}
                            </Text>
                            <View style={styles.habitDotsContainer}>
                                {habitDots}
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
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#2196F3' }]} />
                    <Text style={styles.legendText}>Productivity</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#4CAF50' }]} />
                    <Text style={styles.legendText}>Wellness</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#FF9800' }]} />
                    <Text style={styles.legendText}>Fitness</Text>
                </View>
                <View style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: '#9C27B0' }]} />
                    <Text style={styles.legendText}>Social</Text>
                </View>
            </View>
        </View>
    );

    const renderBestStreak = () => (
        <View style={styles.bestStreakContainer}>
            <Ionicons name="trending-up" size={32} color="#4CAF50" />
            <View>
                <Text style={styles.bestStreakTitle}>Best Streak</Text>
                <Text style={styles.bestStreakText}>12 days for Wellness habits! Keep it up.</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView style={styles.container}>
                {renderHeader()}
                <View style={styles.monthSummary}>
                    <Text style={styles.monthSummaryTitle}>{currentMonth.format('MMMM YYYY')}</Text>
                    <Text style={styles.monthSummaryText}>You completed 84% of your goals this month.</Text>
                </View>
                {renderMonthNavigation()}
                {renderDayNames()}
                {renderDates()}
                {renderActivityLegend()}
                {renderBestStreak()}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#1C1C1C',
    },
    container: {
        flex: 1,
        backgroundColor: '#1C1C1C',
        paddingHorizontal: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    headerTitle: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    monthSummary: {
        marginTop: 20,
        marginBottom: 20,
    },
    monthSummaryTitle: {
        color: 'white',
        fontSize: 24,
        fontWeight: 'bold',
    },
    monthSummaryText: {
        color: '#B0B0B0',
        fontSize: 14,
        marginTop: 4,
    },
    monthNavContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#2C2C2C',
        borderRadius: 10,
        paddingHorizontal: 15,
        paddingVertical: 10,
        marginBottom: 15,
    },
    monthText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    dayNamesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: 10,
    },
    dayNameText: {
        color: '#B0B0B0',
        fontSize: 16,
        width: '14%',
        textAlign: 'center',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
    },
    dateCell: {
        width: '14%', // Roughly 1/7th of the screen width
        aspectRatio: 1, // Make cells square
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 8,
    },
    dateText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
    otherMonthText: {
        color: '#505050',
    },
    habitDotsContainer: {
        flexDirection: 'row',
        marginTop: 4,
    },
    habitDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        marginHorizontal: 1,
    },
    activityLegendContainer: {
        marginTop: 30,
        backgroundColor: '#2C2C2C',
        borderRadius: 10,
        padding: 15,
    },
    legendTitle: {
        color: '#B0B0B0',
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    legendItemsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        width: '48%', // Two items per row
    },
    legendDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        marginRight: 8,
    },
    legendText: {
        color: 'white',
        fontSize: 14,
    },
    bestStreakContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#2C2C2C',
        borderRadius: 10,
        padding: 15,
        marginTop: 20,
        marginBottom: 20,
    },
    bestStreakTitle: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    bestStreakText: {
        color: '#B0B0B0',
        fontSize: 12,
        marginLeft: 10,
    },
});

export default CalendarScreen;
