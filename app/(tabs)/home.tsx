import React, { useMemo } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '@/context/HabitContext';
import { CategoryStyles } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

const Home = () => {
  const router = useRouter();
  const { habits, toggleHabit, getHabitStats } = useHabits();
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const styles = useMemo(() => getStyles(colors), [colors]);

  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  const completedCount = habits.filter(h => h.completed).length;
  const progress = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  return (
    <LinearGradient
      colors={colors.gradient as any}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 100 }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <View style={styles.avatarContainer}>
              <Image
                source={require('../../assets/images/favicon.png')}
                style={styles.avatar}
              />
              <View style={styles.onlineStatus} />
            </View>
            <View>
              <Text style={styles.greeting}>Hi, Alex!</Text>
              <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={22} color={colors.error} />
          </TouchableOpacity>
        </View>

        {/* Daily Progress Section */}
        <View style={styles.progressSection}>
          <LinearGradient
            colors={['rgba(33, 150, 243, 0.2)', 'rgba(33, 150, 243, 0.05)']}
            style={styles.progressCard}
          >
            <View style={styles.progressContent}>
              <View>
                <Text style={styles.progressTitle}>Daily Goal</Text>
                <Text style={styles.progressSubtitle}>{completedCount} of {habits.length} habits done</Text>
              </View>
              <View style={styles.progressRingContainer}>
                <View style={[styles.progressRing, { borderColor: colors.primary }]}>
                  <Text style={styles.progressTextLarge}>{progress}%</Text>
                </View>
              </View>
            </View>
          </LinearGradient>
        </View>

        {/* Motivation Section */}
        <View style={styles.motivationSection}>
          <Text style={styles.quote}>“Small steps lead to big changes.”</Text>
        </View>

        {/* Today's Habits Section */}
        <View style={styles.habitsHeader}>
          <Text style={styles.habitsTitle}>Today’s Habits</Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/calendar')}>
            <Text style={styles.viewAllText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* Habit Cards List */}
        <View style={styles.habitList}>
          {habits.map((habit) => {
            const categoryData = CategoryStyles[habit.category as keyof typeof CategoryStyles] || { color: colors.primary };
            return (
              <TouchableOpacity
                key={habit.id}
                style={styles.habitCard}
                onPress={() => router.push({ pathname: "/(screens)/habit-details", params: { id: habit.id } })}
                activeOpacity={0.7}
              >
                <View style={[styles.habitColorIndicator, { backgroundColor: categoryData.color }]} />
                <View style={styles.habitInfo}>
                  <Text style={[styles.habitName, habit.completed && styles.habitNameCompleted]}>
                    {habit.name}
                  </Text>
                  <View style={styles.habitMetaRow}>
                    <View style={styles.metaWithStreak}>
                      <Ionicons name="time-outline" size={12} color={colors.textMuted} style={{ marginRight: 4 }} />
                      <Text style={styles.habitMeta}>{habit.meta}</Text>
                    </View>
                    <View style={styles.streakBadge}>
                      <MaterialCommunityIcons name="fire" size={14} color={colors.warning} />
                      <Text style={styles.streakText}>{getHabitStats(habit.id).currentStreak}</Text>
                    </View>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => toggleHabit(habit.id)}
                  style={[
                    styles.checkbox,
                    habit.completed && { backgroundColor: colors.success, borderColor: colors.success }
                  ]}
                >
                  {habit.completed && <Ionicons name="checkmark" size={16} color="#fff" />}
                </TouchableOpacity>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.fab, { bottom: Platform.OS === 'ios' ? 110 : 90 }]}
        onPress={() => router.push('/(screens)/add-habit')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default Home;

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.background,
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  date: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.error + '20', // slight red background
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressSection: {
    marginBottom: 25,
  },
  progressCard: {
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  progressContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  progressSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  progressRingContainer: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  progressTextLarge: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
  motivationSection: {
    marginBottom: 32,
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    color: colors.textSecondary,
    textAlign: 'left',
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    paddingLeft: 16,
    lineHeight: 24,
  },
  habitsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  habitsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
  viewAllText: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: '600',
  },
  habitList: {
    gap: 12,
  },
  habitCard: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.02)',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  habitColorIndicator: {
    width: 4,
    height: 36,
    borderRadius: 2,
    marginRight: 16,
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textMuted,
  },
  habitMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  metaWithStreak: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  habitMeta: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,152,0,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 10,
  },
  streakText: {
    color: colors.warning,
    fontSize: 11,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  fab: {
    position: 'absolute',
    right: 20,
    backgroundColor: colors.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
});
