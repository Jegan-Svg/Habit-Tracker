import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Svg, Path } from 'react-native-svg';
import { useTheme } from '@/context/ThemeContext';

import { useMockData } from '@/hooks/useMockData';
import { TimeRange, CompletionData } from '@/constants/mog_data';

// --- Helper Functions ---
const filterDataByRange = (data: CompletionData[], range: TimeRange): CompletionData[] => {
    const now = new Date();
    let daysToSubtract = 0;
    switch (range) {
        case 'Day': daysToSubtract = 1; break; 
        case 'Week': daysToSubtract = 7; break;
        case 'Month': daysToSubtract = 30; break;
        case 'Year': daysToSubtract = 365; break;
    }

    const cutoffDate = new Date(now);
    cutoffDate.setDate(cutoffDate.getDate() - daysToSubtract);

    return data.filter(d => new Date(d.date) >= cutoffDate);
};

const calculateAverageCompletion = (data: CompletionData[]) => {
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, curr) => acc + curr.completionPercentage, 0);
    return Math.round(sum / data.length);
};

// --- Components ---

const StatisticsScreen = () => {
    const router = useRouter();
    const { colors, isDarkMode } = useTheme();
    const [selectedRange, setSelectedRange] = useState<TimeRange>('Week');
    const { habits, completionData } = useMockData();

    const styles = useMemo(() => getStyles(colors, isDarkMode), [colors, isDarkMode]);

    // --- Derived Metrics ---
    const filteredData = useMemo(() => {
        return filterDataByRange(completionData, selectedRange === 'Day' ? 'Week' : selectedRange);
    }, [selectedRange, completionData]);

    const stats = useMemo(() => {
        const avgCompletion = calculateAverageCompletion(filteredData);
        const totalHabits = habits.length;

        // Delta simulation
        const prevData = filterDataByRange(completionData.slice(0, -filteredData.length), selectedRange === 'Day' ? 'Week' : selectedRange);
        const prevAvg = calculateAverageCompletion(prevData);
        const deltaCompletion = avgCompletion - prevAvg;

        return {
            totalHabits,
            habitDelta: '+2', 
            avgCompletion,
            completionDelta: deltaCompletion >= 0 ? `+${deltaCompletion.toFixed(1)}%` : `${deltaCompletion.toFixed(1)}%`,
            isPositive: deltaCompletion >= 0,
        };
    }, [filteredData, selectedRange, habits, completionData]);

    const categoryData = useMemo(() => {
        const categories: Record<string, number> = {};
        habits.forEach(h => {
            if (!categories[h.category]) categories[h.category] = 0;
            categories[h.category]++;
        });

        const total = habits.length;
        return Object.keys(categories).map(cat => ({
            name: cat,
            count: categories[cat],
            percentage: Math.round((categories[cat] / total) * 100)
        })).sort((a, b) => b.percentage - a.percentage);
    }, [habits]);

    const topStreaks = useMemo(() => {
        return [...habits].map(h => {
             const sortedHistory = [...h.history].sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
             let streak = 0;
             let checkDate = new Date();
             checkDate.setHours(0, 0, 0, 0);
             for (const dateStr of sortedHistory) {
                 const d = new Date(dateStr);
                 d.setHours(0, 0, 0, 0);
                 const diffDays = Math.floor((checkDate.getTime() - d.getTime()) / (1000 * 3600 * 24));
                 if (diffDays <= 1) {
                     streak++;
                     checkDate = d;
                 } else {
                     break;
                 }
             }
             return { ...h, calculatedStreak: streak };
        }).sort((a, b) => b.calculatedStreak - a.calculatedStreak).slice(0, 3);
    }, [habits]);

    // --- Chart Logic ---
    const Chart = ({ data }: { data: CompletionData[] }) => {
        if (data.length < 2) return <View style={styles.chartPlaceholder}><Text style={styles.chartPlaceholderText}>Not enough data for chart</Text></View>;

        const height = 150;
        const width = Dimensions.get('window').width - 60; // Padding
        const maxVal = 100;

        // Generate Path
        const points = data.map((d, i) => {
            const x = (i / (data.length - 1)) * width;
            const y = height - (d.completionPercentage / maxVal) * height;
            return `${x},${y}`;
        });

        const pathD = `M ${points.join(' L ')}`;
        const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

        return (
            <View style={styles.chartContainer}>
                <Svg height={height} width={width}>
                    <Path d={areaD} fill={colors.primary + '33'} />
                    <Path d={pathD} stroke={colors.primary} strokeWidth="3" fill="none" />
                </Svg>
                <View style={styles.chartLabels}>
                    <Text style={styles.chartLabelText}>Start</Text>
                    <Text style={styles.chartLabelText}>End</Text>
                </View>
            </View>
        );
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Statistics & Insights</Text>
                <TouchableOpacity onPress={() => router.push('/(screens)/settings')}>
                    <Ionicons name="settings-outline" size={24} color={colors.text} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Time Filters */}
                <View style={styles.filterContainer}>
                    {(['Day', 'Week', 'Month', 'Year'] as TimeRange[]).map((range) => (
                        <TouchableOpacity
                            key={range}
                            style={[styles.filterButton, selectedRange === range && styles.filterButtonActive]}
                            onPress={() => setSelectedRange(range)}
                        >
                            <Text style={[styles.filterText, selectedRange === range && styles.filterTextActive]}>
                                {range}
                            </Text>
                            {selectedRange === range && <View style={styles.activeIndicator} />}
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Summary Cards */}
                <View style={styles.cardsContainer}>
                    <View style={styles.statCard}>
                        <Text style={styles.cardLabel}>TOTAL HABITS</Text>
                        <View style={styles.cardValueRow}>
                            <Text style={styles.cardValue}>{stats.totalHabits}</Text>
                            <Text style={styles.deltaPositive}>{stats.habitDelta}</Text>
                        </View>
                    </View>
                    <View style={styles.statCard}>
                        <Text style={styles.cardLabel}>AVG. COMPLETION</Text>
                        <View style={styles.cardValueRow}>
                            <Text style={styles.cardValue}>{stats.avgCompletion}%</Text>
                            <Text style={[stats.isPositive ? styles.deltaPositive : styles.deltaNegative]}>
                                {stats.completionDelta}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* Consistency Chart */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Habit Consistency</Text>
                    <View style={styles.chartCard}>
                        <View style={styles.chartHeader}>
                            <View>
                                <Text style={styles.chartLabel}>Overall Progress</Text>
                                <Text style={styles.chartBigValue}>{stats.avgCompletion}%</Text>
                            </View>
                            <View style={styles.trendBadge}>
                                <Ionicons name={stats.isPositive ? "arrow-up" : "arrow-down"} size={12} color={stats.isPositive ? colors.success : colors.error} />
                                <Text style={[styles.trendText, { color: stats.isPositive ? colors.success : colors.error }]}>
                                    {stats.completionDelta.replace('+', '').replace('-', '')}
                                </Text>
                            </View>
                        </View>
                        <Chart data={filteredData} />
                    </View>
                </View>

                {/* Category Focus */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Category Focus</Text>
                    <View style={styles.chartCard}>
                        {categoryData.map((cat, index) => (
                            <View key={cat.name} style={styles.categoryRow}>
                                <View style={styles.categoryInfo}>
                                    <Text style={styles.categoryName}>{cat.name}</Text>
                                    <Text style={styles.categoryPercentage}>{cat.percentage}%</Text>
                                </View>
                                <View style={styles.progressBarBg}>
                                    <View
                                        style={[
                                            styles.progressBarFill,
                                            {
                                                width: `${cat.percentage}%`,
                                                backgroundColor: getCategoryColor(cat.name, colors) 
                                            }
                                        ]}
                                    />
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Top Streaks */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Top Streaks</Text>
                    {topStreaks.map((habit) => (
                        <View key={habit.id} style={styles.streakCard}>
                            <View style={styles.streakIconContainer}>
                                <Ionicons name={getCategoryIcon(habit.category)} size={24} color={colors.primary} />
                            </View>
                            <View style={styles.streakInfo}>
                                <Text style={styles.streakHabitName}>{habit.name}</Text>
                                <Text style={styles.streakGoal}>{habit.meta}</Text>
                            </View>
                            <View style={styles.streakValueContainer}>
                                <Text style={styles.streakValue}>{habit.calculatedStreak} days</Text>
                                <Text style={styles.streakLabel}>CURRENT</Text>
                            </View>
                        </View>
                    ))}
                </View>

            </ScrollView>
        </View>
    );
};

// --- Helpers for Colors/Icons ---
const getCategoryColor = (category: string, colors: any) => {
    switch (category) {
        case 'Health': return colors.primary;
        case 'Productivity': return '#7C4DFF';
        case 'Mindfulness': return '#00BFA5';
        default: return colors.textSecondary;
    }
};

const getCategoryIcon = (category: string): keyof typeof Ionicons.glyphMap => {
    switch (category) {
        case 'Health': return 'fitness';
        case 'Productivity': return 'briefcase';
        case 'Mindfulness': return 'leaf';
        default: return 'bookmark';
    }
};

export default StatisticsScreen;

const getStyles = (colors: any, isDarkMode: boolean) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background, 
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    filterContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 10,
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: colors.surface,
    },
    filterButton: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        alignItems: 'center',
    },
    filterButtonActive: {
        // Active state styles
    },
    filterText: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 5,
    },
    filterTextActive: {
        color: colors.primary, 
        fontWeight: 'bold',
    },
    activeIndicator: {
        width: 20,
        height: 3,
        backgroundColor: colors.primary,
        borderRadius: 2,
    },
    cardsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statCard: {
        backgroundColor: colors.surface, 
        borderRadius: 12,
        padding: 15,
        width: '48%',
        elevation: 3,
        shadowColor: isDarkMode ? '#000' : colors.textMuted,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDarkMode ? 0.2 : 0.1,
        shadowRadius: 4,
    },
    cardLabel: {
        fontSize: 12,
        color: colors.textSecondary,
        marginBottom: 8,
        letterSpacing: 0.5,
    },
    cardValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    cardValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginRight: 8,
    },
    deltaPositive: {
        fontSize: 14,
        color: colors.success, 
        fontWeight: 'bold',
    },
    deltaNegative: {
        fontSize: 14,
        color: colors.error, 
        fontWeight: 'bold',
    },
    sectionContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 15,
    },
    chartCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 20,
    },
    chartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    chartLabel: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 5,
    },
    chartBigValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.text,
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.success + '20', // Green tint
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    trendText: {
        fontSize: 12,
        fontWeight: 'bold',
        marginLeft: 4,
    },
    chartContainer: {
        alignItems: 'center',
        marginTop: 10,
    },
    chartPlaceholder: {
        height: 150,
        justifyContent: 'center',
        alignItems: 'center',
    },
    chartPlaceholderText: {
        color: colors.textMuted,
    },
    chartLabels: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    chartLabelText: {
        color: colors.textMuted,
        fontSize: 10,
    },
    categoryRow: {
        marginBottom: 15,
    },
    categoryInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    categoryName: {
        color: colors.text,
        fontSize: 14,
        fontWeight: '600',
    },
    categoryPercentage: {
        color: colors.textSecondary,
        fontSize: 14,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: colors.background,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    streakCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    streakIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary + '20',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    streakInfo: {
        flex: 1,
    },
    streakHabitName: {
        color: colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    streakGoal: {
        color: colors.textSecondary,
        fontSize: 12,
    },
    streakValueContainer: {
        alignItems: 'flex-end',
    },
    streakValue: {
        color: colors.success,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    streakLabel: {
        color: colors.textMuted,
        fontSize: 10,
        fontWeight: 'bold',
    },
});
