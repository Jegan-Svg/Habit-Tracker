import { View, Text, StyleSheet, Button, TextInput, FlatList } from 'react-native';
import React, { useState } from 'react';

interface Habit {
  id: string;
  name: string;
  completed: boolean;
}

export default function HabitTrackerScreen() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabitName, setNewHabitName] = useState('');

  const addHabit = () => {
    if (newHabitName.trim() === '') return;
    const newHabit: Habit = {
      id: Math.random().toString(),
      name: newHabitName,
      completed: false,
    };
    setHabits([...habits, newHabit]);
    setNewHabitName('');
  };

  const toggleHabitComplete = (id: string) => {
    setHabits(habits.map(habit =>
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    ));
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Habit Tracker</Text>
      <TextInput
        style={styles.input}
        placeholder="Add new habit"
        value={newHabitName}
        onChangeText={setNewHabitName}
      />
      <View style={{ width: '90%' }}>
        <Button title="Add Habit" onPress={addHabit} />
      </View>

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.habitItem}>
            <Text style={[styles.habitName, item.completed && styles.completedHabit]}>
              {item.name}
            </Text>
            <Button title={item.completed ? "Undo" : "Complete"} onPress={() => toggleHabitComplete(item.id)} />
            <View style={{ marginLeft: 10 }}>
              <Button title="Delete" onPress={() => deleteHabit(item.id)} color="red" />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  habitItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '90%',
    padding: 10,
    marginVertical: 5,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 5,
    marginBottom: 10,
  },
  habitName: {
    flex: 1,
    fontSize: 18,
  },
  completedHabit: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
});
