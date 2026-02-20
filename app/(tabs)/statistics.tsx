import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Svg, Path, Line, Text as SvgText } from 'react-native-svg';

// --- Types ---
type TimeRange = 'Day' | 'Week' | 'Month' | 'Year';

interface HabitData {
    id: string;
    name: string;
    category: string;
    dailyGoal: string; // e.g., "30 min"
    streakDays: number;
}

interface CompletionData {
    date: string; // ISO YYYY-MM-DD
    completionPercentage: number; // 0-100
    totalHabits: number;
    completedHabits: number;
}

// --- Mock Data ---
const MOCK_HABITS: HabitData[] = [
    { id: '1', name: 'Morning Run', category: 'Health', dailyGoal: '30 min', streakDays: 15 },
    { id: '2', name: 'Meditation', category: 'Mindfulness', dailyGoal: '10 min', streakDays: 12 },
    { id: '3', name: 'Reading', category: 'Personal Growth', dailyGoal: '20 pages', streakDays: 8 },
    { id: '4', name: 'Coding', category: 'Productivity', dailyGoal: '1 hour', streakDays: 5 },
    { id: '5', name: 'Drink Water', category: 'Health', dailyGoal: '2L', streakDays: 20 },
    { id: '6', name: 'Journaling', category: 'Mindfulness', dailyGoal: '1 entry', streakDays: 3 },
];

// Generate mock completion data for the last 365 days
const generateMockCompletionData = (): CompletionData[] => {
    const data: CompletionData[] = [];
    const today = new Date();
    for (let i = 0; i < 365; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        // Random completion between 40% and 100% with some variance
        const completion = Math.min(100, Math.max(40, Math.floor(Math.random() * 60) + 40 + Math.sin(i / 10) * 20));
        data.push({
            date: date.toISOString().split('T')[0],
            completionPercentage: completion,
            totalHabits: Math.floor(Math.random() * 2) + 10, // 10-12 habits
            completedHabits: Math.floor((completion / 100) * 11),
        });
    }
    return data.reverse(); // Oldest to newest
};

const MOCK_COMPLETION_DATA = generateMockCompletionData();

// --- Helper Functions ---
const filterDataByRange = (data: CompletionData[], range: TimeRange): CompletionData[] => {
    const now = new Date();
    let daysToSubtract = 0;
    switch (range) {
        case 'Day': daysToSubtract = 1; break; // Show hourly if we had hourly data, but for now just showing "Today" context or last 24h metrics conceptually
        case 'Week': daysToSubtract = 7; break;
        case 'Month': daysToSubtract = 30; break;
        case 'Year': daysToSubtract = 365; break;
    }

    // For 'Day', we might show the last 7 days chart but highlight today, or just show today's stat.
    // Design implies chart logic for all. Let's return the relevant slice.
    // If 'Day' is selected, we perform logic for "Today" but chart might show context.
    // Actually, UI shows "Day" tab. Let's assume it filters metrics for Today, but Chart shows intra-day or just a flat line?
    // Common pattern: 'Day' usually shows metrics for today, chart might be "Last 24 hours" or "This Week" focused on today.
    // Let's implement simpler logic: Filter chart data to appropriate window for trend visualization.

    const cutoffDate = new Date(now);
    cutoffDate.setDate(cutoffDate.getDate() - daysToSubtract);

    return data.filter(d => new Date(d.date) >= cutoffDate);
};

const calculateAverageCompletion = (data: CompletionData[]) => {
    if (data.length === 0) return 0;
    const sum = data.reduce((acc, curr) => acc + curr.completionPercentage, 0);
    return Math.round(sum / data.length);
};

const calculateTotalHabitsMetric = (range: TimeRange, habits: HabitData[]) => {
    // Logic: derived from current active habits.
    // In a real app, this might account for archived habits.
    return habits.length;
};

// --- Components ---

const StatisticsScreen = () => {
    const router = useRouter();
    const [selectedRange, setSelectedRange] = useState<TimeRange>('Week');

    // --- Derived Metrics ---
    const filteredData = useMemo(() => {
        // For 'Day', we return last 7 days to show *some* chart context, but metrics focus on Today.
        // Ideally 'Day' chart would be hourly. Given mock data is daily, let's treat 'Day' as "Today's View" but chart shows "Last 7 Days" context for consistency, or just return 1 point.
        // Let's stick to strict range for chart to be "logic-driven".
        return filterDataByRange(MOCK_COMPLETION_DATA, selectedRange === 'Day' ? 'Week' : selectedRange);
    }, [selectedRange]);

    const stats = useMemo(() => {
        const avgCompletion = calculateAverageCompletion(filteredData);
        const totalHabits = MOCK_HABITS.length;

        // Delta simulation
        const prevData = filterDataByRange(MOCK_COMPLETION_DATA.slice(0, -filteredData.length), selectedRange === 'Day' ? 'Week' : selectedRange);
        const prevAvg = calculateAverageCompletion(prevData);
        const deltaCompletion = avgCompletion - prevAvg;

        return {
            totalHabits,
            habitDelta: '+2', // Mocked for now, strictly would need historical habit count data
            avgCompletion,
            completionDelta: deltaCompletion >= 0 ? `+${deltaCompletion.toFixed(1)}%` : `${deltaCompletion.toFixed(1)}%`,
            isPositive: deltaCompletion >= 0,
        };
    }, [filteredData, selectedRange]);

    const categoryData = useMemo(() => {
        // Derived from habits + random completion simulation for category progress
        const categories: Record<string, number> = {};
        MOCK_HABITS.forEach(h => {
            if (!categories[h.category]) categories[h.category] = 0;
            categories[h.category]++;
        });

        const total = MOCK_HABITS.length;
        return Object.keys(categories).map(cat => ({
            name: cat,
            count: categories[cat],
            percentage: Math.round((categories[cat] / total) * 100)
        })).sort((a, b) => b.percentage - a.percentage);
    }, []);

    const topStreaks = useMemo(() => {
        return [...MOCK_HABITS].sort((a, b) => b.streakDays - a.streakDays).slice(0, 3);
    }, []);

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

        // Simple smooth curve approximation or polyline
        const pathD = `M ${points.join(' L ')}`;
        // Gradient area path
        const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

        return (
            <View style={styles.chartContainer}>
                <Svg height={height} width={width}>
                    {/* Fill Area (Simulated opacity) */}
                    <Path d={areaD} fill="rgba(33, 150, 243, 0.2)" />
                    {/* Stroke Line */}
                    <Path d={pathD} stroke="#2196F3" strokeWidth="3" fill="none" />
                </Svg>
                {/* X-Axis labels */}
                <View style={styles.chartLabels}>
                    {/* Logic to show specifically constrained labels usually goes here */}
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
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Statistics & Insights</Text>
                <TouchableOpacity onPress={() => router.push('/(screens)/settings')}>
                    <Ionicons name="settings-outline" size={24} color="#fff" />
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
                                <Ionicons name={stats.isPositive ? "arrow-up" : "arrow-down"} size={12} color={stats.isPositive ? "#4CAF50" : "#FF5252"} />
                                <Text style={[styles.trendText, { color: stats.isPositive ? "#4CAF50" : "#FF5252" }]}>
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
                                                backgroundColor: getCategoryColor(cat.name) // Dynamic color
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
                                <Ionicons name={getCategoryIcon(habit.category)} size={24} color="#2196F3" />
                            </View>
                            <View style={styles.streakInfo}>
                                <Text style={styles.streakHabitName}>{habit.name}</Text>
                                <Text style={styles.streakGoal}>Daily goal: {habit.dailyGoal}</Text>
                            </View>
                            <View style={styles.streakValueContainer}>
                                <Text style={styles.streakValue}>{habit.streakDays} days</Text>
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
const getCategoryColor = (category: string) => {
    switch (category) {
        case 'Health': return '#2196F3';
        case 'Productivity': return '#7C4DFF';
        case 'Mindfulness': return '#00BFA5';
        default: return '#9E9E9E';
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

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0A1C3C', // Deep dark blue background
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
        color: '#fff',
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
        borderBottomColor: 'rgba(255,255,255,0.1)',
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
        color: '#889eb5',
        marginBottom: 5,
    },
    filterTextActive: {
        color: '#2196F3', // Blue accent
        fontWeight: 'bold',
    },
    activeIndicator: {
        width: 20,
        height: 3,
        backgroundColor: '#2196F3',
        borderRadius: 2,
    },
    cardsContainer: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    statCard: {
        backgroundColor: '#162544', // Slightly lighter card bg
        borderRadius: 12,
        padding: 15,
        width: '48%',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    cardLabel: {
        fontSize: 12,
        color: '#889eb5',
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
        color: '#fff',
        marginRight: 8,
    },
    deltaPositive: {
        fontSize: 14,
        color: '#4CAF50', // Green
        fontWeight: 'bold',
    },
    deltaNegative: {
        fontSize: 14,
        color: '#FF5252', // Red
        fontWeight: 'bold',
    },
    sectionContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 15,
    },
    chartCard: {
        backgroundColor: '#162544',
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
        color: '#889eb5',
        marginBottom: 5,
    },
    chartBigValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(76, 175, 80, 0.1)', // Green tint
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
        color: '#556',
    },
    chartLabels: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    chartLabelText: {
        color: '#556',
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
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
    },
    categoryPercentage: {
        color: '#889eb5',
        fontSize: 14,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#0A1C3C',
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    streakCard: {
        backgroundColor: '#162544',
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
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    streakInfo: {
        flex: 1,
    },
    streakHabitName: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    streakGoal: {
        color: '#889eb5',
        fontSize: 12,
    },
    streakValueContainer: {
        alignItems: 'flex-end',
    },
    streakValue: {
        color: '#4CAF50',
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    streakLabel: {
        color: '#889eb5',
        fontSize: 10,
        fontWeight: 'bold',
    },
});
