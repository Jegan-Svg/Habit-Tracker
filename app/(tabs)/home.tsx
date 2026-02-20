import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../../context/HabitContext';

const Home = () => {
  const router = useRouter();
  const { habits, toggleHabit } = useHabits();
  const insets = useSafeAreaInsets();

  const handleLogout = () => {
    router.replace('/(auth)/login');
  };

  const completedCount = habits.filter(h => h.completed).length;
  const progress = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e', '#0f3460']}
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
            <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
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
                <View style={[styles.progressRing, { borderColor: '#2196F3' }]}>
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
          {habits.map((habit) => (
            <TouchableOpacity
              key={habit.id}
              style={styles.habitCard}
              onPress={() => router.push({ pathname: "/(screens)/habit-details", params: { id: habit.id } })}
              activeOpacity={0.7}
            >
              <View style={[styles.habitColorIndicator, { backgroundColor: getCategoryColor(habit.category) }]} />
              <View style={styles.habitInfo}>
                <Text style={[styles.habitName, habit.completed && styles.habitNameCompleted]}>
                  {habit.name}
                </Text>
                <View style={styles.habitMetaRow}>
                  <Ionicons name="time-outline" size={12} color="#ccc" style={{ marginRight: 4 }} />
                  <Text style={styles.habitMeta}>{habit.meta}</Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() => toggleHabit(habit.id)}
                style={[
                  styles.checkbox,
                  habit.completed && { backgroundColor: '#4CAF50', borderColor: '#4CAF50' }
                ]}
              >
                {habit.completed && <Ionicons name="checkmark" size={16} color="#fff" />}
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 20 }]}
        onPress={() => router.push('/(screens)/add-habit')}
        activeOpacity={0.8}
      >
        <Ionicons name="add" size={32} color="#fff" />
      </TouchableOpacity>
    </LinearGradient>
  );
};

const getCategoryColor = (category: string) => {
  switch (category?.toUpperCase()) {
    case 'HEALTH':
      return '#4CAF50'; // Green
    case 'WORK':
      return '#FF9800'; // Orange
    case 'MIND':
      return '#9C27B0'; // Purple
    case 'SOCIAL':
      return '#2196F3'; // Blue
    case 'FINANCE':
      return '#FFD700'; // Gold
    default:
      return '#607D8B'; // Blue Grey
  }
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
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
    backgroundColor: '#4CAF50',
    borderWidth: 2,
    borderColor: '#1a1a2e',
  },
  greeting: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
  date: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  progressSection: {
    marginBottom: 25,
  },
  progressCard: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(33, 150, 243, 0.3)',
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
    marginBottom: 4,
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
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  quote: {
    fontSize: 16,
    fontStyle: 'italic',
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'left',
    borderLeftWidth: 3,
    borderLeftColor: '#2196F3',
    paddingLeft: 15,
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
    color: '#fff',
  },
  viewAllText: {
    fontSize: 14,
    color: '#2196F3',
    fontWeight: '600',
  },
  habitList: {},
  habitCard: {
    flexDirection: 'row',
    backgroundColor: '#2e3a59',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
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
    height: 40,
    borderRadius: 2,
    marginRight: 15,
  },
  habitInfo: {
    flex: 1,
  },
  habitName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
    color: 'rgba(255,255,255,0.4)',
  },
  habitMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  habitMeta: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  fab: {
    position: 'absolute',
    right: 20,
    backgroundColor: '#2196F3',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#2196F3',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
      },
      android: {
        elevation: 8,
      },
    }),
  },
});
