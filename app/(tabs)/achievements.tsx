import React, { useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Svg, Circle } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';
import { useMockData } from '@/hooks/useMockData';

// --- Components ---

const ProgressBar = ({ progress, colors, styles }: { progress: number, colors: any, styles: any }) => {
    return (
        <View style={styles.progressBarBackground}>
            <LinearGradient
                colors={['#4facfe', '#00f2fe']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressBarFill, { width: `${progress}%` }]}
            />
        </View>
    );
};

const CircularProgress = ({
    progress,
    colors,
    styles,
    size = 120,
    strokeWidth = 10,
    currentLevel
}: {
    progress: number;
    colors: any;
    styles: any;
    size?: number;
    strokeWidth?: number;
    currentLevel: number;
}) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
                <Circle
                    stroke={colors.surface}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                <Circle
                    stroke={colors.accent}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            <View style={styles.circularContent}>
                <Text style={styles.levelText}>{currentLevel}</Text>
                <Text style={styles.levelLabel}>LEVEL</Text>
            </View>
        </View>
    );
};

const AchievementsScreen = () => {
    const router = useRouter();
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);
    const { userLevel, season, achievements } = useMockData();

    const levelProgress = useMemo(() => {
        return Math.min(100, Math.max(0, (userLevel.currentXP / userLevel.xpForNextLevel) * 100));
    }, [userLevel]);

    const xpRemaining = useMemo(() => {
        return userLevel.xpForNextLevel - userLevel.currentXP;
    }, [userLevel]);

    const seasonProgress = useMemo(() => {
        return Math.min(100, Math.max(0, (season.currentXP / season.maxXP) * 100));
    }, [season]);

    const unlockedAchievements = useMemo(() => {
        return achievements.filter(a => a.earned).sort((a, b) => new Date(b.earnedDate || '').getTime() - new Date(a.earnedDate || '').getTime());
    }, [achievements]);

    const lockedAchievements = useMemo(() => {
        return achievements.filter(a => !a.earned);
    }, [achievements]);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color={colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Achievements</Text>
                <TouchableOpacity>
                    <Ionicons name="share-outline" size={24} color={colors.text} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.levelSection}>
                    <CircularProgress progress={levelProgress} size={150} strokeWidth={12} colors={colors} styles={styles} currentLevel={userLevel.currentLevel} />
                    <View style={styles.levelInfo}>
                        <Text style={styles.tierText}>{userLevel.tier}</Text>
                        <Text style={styles.xpText}>{userLevel.currentXP} / {userLevel.xpForNextLevel} XP</Text>
                        <Text style={styles.xpRemainingText}>{xpRemaining} XP to next level</Text>
                    </View>
                </View>

                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Season Progress</Text>
                        <Text style={styles.seasonTime}>{season.daysRemaining} days left</Text>
                    </View>
                    <View style={styles.seasonCard}>
                        <View style={styles.seasonCardHeader}>
                            <Text style={styles.seasonName}>{season.name}</Text>
                            <Text style={styles.seasonXP}>{season.currentXP} / {season.maxXP} XP</Text>
                        </View>
                        <ProgressBar progress={seasonProgress} colors={colors} styles={styles} />
                    </View>
                </View>

                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Recent Badges</Text>
                    <View style={styles.badgesGrid}>
                        {unlockedAchievements.map((achievement) => (
                            <View key={achievement.id} style={styles.badgeCard}>
                                <View style={styles.badgeIconContainer}>
                                    <Ionicons name={achievement.icon} size={32} color={colors.warning} />
                                </View>
                                <Text style={styles.badgeTitle}>{achievement.title}</Text>
                                <Text style={styles.badgeDate}>{achievement.earnedDate}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Locked</Text>
                    {lockedAchievements.map((achievement) => {
                        const progress = achievement.maxProgress
                            ? Math.round(((achievement.progress || 0) / achievement.maxProgress) * 100)
                            : 0;

                        return (
                            <View key={achievement.id} style={styles.lockedCard}>
                                <View style={[styles.badgeIconContainer, styles.lockedIconContainer]}>
                                    <Ionicons name="lock-closed" size={24} color={colors.textMuted} />
                                </View>
                                <View style={styles.lockedInfo}>
                                    <Text style={styles.lockedTitle}>{achievement.title}</Text>
                                    <Text style={styles.lockedDesc}>{achievement.description}</Text>
                                    {achievement.maxProgress && (
                                        <View style={styles.progressContainer}>
                                            <View style={styles.miniProgressBarBg}>
                                                <View style={[styles.miniProgressBarFill, { width: `${progress}%` }]} />
                                            </View>
                                            <Text style={styles.progressText}>{achievement.progress}/{achievement.maxProgress}</Text>
                                        </View>
                                    )}
                                </View>
                            </View>
                        );
                    })}
                </View>
            </ScrollView>
        </View>
    );
};

export default AchievementsScreen;

const getStyles = (colors: any) => StyleSheet.create({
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
        paddingBottom: 100,
    },
    levelSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    circularContent: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center',
    },
    levelText: {
        fontSize: 36,
        fontWeight: 'bold',
        color: colors.text,
    },
    levelLabel: {
        fontSize: 12,
        color: colors.textSecondary,
        letterSpacing: 1,
    },
    levelInfo: {
        marginTop: 20,
        alignItems: 'center',
    },
    tierText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.accent,
        marginBottom: 5,
    },
    xpText: {
        fontSize: 16,
        color: colors.text,
        marginBottom: 5,
    },
    xpRemainingText: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    sectionContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    seasonTime: {
        fontSize: 14,
        color: colors.accent,
    },
    seasonCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 20,
    },
    seasonCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    seasonName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colors.text,
    },
    seasonXP: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    progressBarBackground: {
        height: 8,
        backgroundColor: colors.background,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 4,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    badgeCard: {
        backgroundColor: colors.surface,
        width: '48%',
        borderRadius: 16,
        padding: 15,
        alignItems: 'center',
        marginBottom: 15,
    },
    badgeIconContainer: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.warning + '20', // warning color with 20% opacity
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: colors.warning + '50',
    },
    badgeTitle: {
        color: colors.text,
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 5,
        textAlign: 'center',
    },
    badgeDate: {
        color: colors.textSecondary,
        fontSize: 12,
    },
    lockedCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        opacity: 0.8,
    },
    lockedIconContainer: {
        backgroundColor: colors.textMuted + '20',
        borderColor: colors.textMuted + '50',
        marginRight: 15,
        marginBottom: 0,
        width: 50,
        height: 50,
    },
    lockedInfo: {
        flex: 1,
    },
    lockedTitle: {
        color: colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    lockedDesc: {
        color: colors.textMuted,
        fontSize: 12,
        marginBottom: 8,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    miniProgressBarBg: {
        flex: 1,
        height: 4,
        backgroundColor: colors.background,
        borderRadius: 2,
        marginRight: 10,
        overflow: 'hidden',
    },
    miniProgressBarFill: {
        height: '100%',
        backgroundColor: colors.accent,
        borderRadius: 2,
    },
    progressText: {
        color: colors.textSecondary,
        fontSize: 10,
    },
});
