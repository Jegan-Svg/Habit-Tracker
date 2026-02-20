import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Switch, Alert, Platform } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '../../context/HabitContext';

const categories = [
    { name: 'Health', icon: 'heart', color: '#4CAF50' },
    { name: 'Work', icon: 'briefcase', color: '#FF9800' },
    { name: 'Mind', icon: 'brain', color: '#9C27B0' },
    { name: 'Social', icon: 'account-group', color: '#2196F3' },
    { name: 'Finance', icon: 'currency-usd', color: '#FFD700' },
    { name: 'Hobby', icon: 'gamepad-variant', color: '#FF5722' },
];

const colors = [
    '#FF6347', '#FFD700', '#ADFF2F', '#6495ED',
    '#DA70D6', '#20B2AA', '#FFA07A', '#9370DB',
];

export default function AddNewHabitScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { addHabit } = useHabits();
    const [habitName, setHabitName] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedFrequency, setSelectedFrequency] = useState('Daily');
    const [timeReminderEnabled, setTimeReminderEnabled] = useState(false);
    const [timeReminder, setTimeReminder] = useState('08:00 AM');
    const [selectedColor, setSelectedColor] = useState('#6495ED');

    const handleCreateHabit = () => {
        if (!habitName.trim()) {
            Alert.alert('Error', 'Please enter a habit name');
            return;
        }
        if (!selectedCategory) {
            Alert.alert('Error', 'Please select a category');
            return;
        }

        const newHabit = {
            id: Date.now().toString(),
            name: habitName,
            category: selectedCategory.toUpperCase(),
            meta: `${selectedFrequency}${timeReminderEnabled ? ` • ${timeReminder}` : ''}`,
            completed: false,
        };

        addHabit(newHabit);
        router.replace('/(tabs)/home');
    };

    const handleClose = () => {
        router.back();
    };

    return (
        <LinearGradient colors={['#1a1a2e', '#16213e', '#0f3460']} style={styles.container}>
            <Stack.Screen
                options={{
                    headerShown: false,
                }}
            />
            {/* Custom Header */}
            <View style={[styles.customHeader, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                    <Ionicons name="close" size={28} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitleText}>New Habit</Text>
                <TouchableOpacity onPress={handleCreateHabit} style={styles.createBtn}>
                    <Text style={styles.createBtnText}>Save</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                contentContainerStyle={[styles.scrollViewContent, { paddingBottom: insets.bottom + 40 }]}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.section}>
                    <Text style={styles.label}>HABIT NAME</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="e.g. Read for 30 mins"
                        placeholderTextColor="rgba(255,255,255,0.3)"
                        value={habitName}
                        onChangeText={setHabitName}
                        autoFocus
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>CHOOSE CATEGORY</Text>
                    <View style={styles.categoryGrid}>
                        {categories.map((category) => (
                            <TouchableOpacity
                                key={category.name}
                                style={[
                                    styles.categoryChip,
                                    selectedCategory === category.name && { backgroundColor: category.color, borderColor: category.color },
                                ]}
                                onPress={() => setSelectedCategory(category.name)}>
                                <MaterialCommunityIcons
                                    name={category.icon as any}
                                    size={22}
                                    color={selectedCategory === category.name ? '#fff' : 'rgba(255,255,255,0.5)'}
                                />
                                <Text
                                    style={[
                                        styles.categoryText,
                                        selectedCategory === category.name && styles.selectedCategoryText,
                                    ]}>
                                    {category.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>FREQUENCY</Text>
                    <View style={styles.segmentedControl}>
                        {['Daily', 'Weekly', 'Custom'].map((option) => (
                            <TouchableOpacity
                                key={option}
                                style={[
                                    styles.segmentedControlOption,
                                    selectedFrequency === option && styles.selectedSegmentedControlOption,
                                ]}
                                onPress={() => setSelectedFrequency(option)}>
                                <Text
                                    style={[
                                        styles.segmentedControlText,
                                        selectedFrequency === option && styles.selectedSegmentedControlText,
                                    ]}>
                                    {option}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.section}>
                    <View style={styles.labelRow}>
                        <Text style={styles.label}>REMINDER</Text>
                        <Switch
                            trackColor={{ false: '#3e3e3e', true: '#2196F3' }}
                            thumbColor={timeReminderEnabled ? '#fff' : '#f4f3f4'}
                            ios_backgroundColor="#3e3e3e"
                            onValueChange={setTimeReminderEnabled}
                            value={timeReminderEnabled}
                            style={{ transform: [{ scaleX: .8 }, { scaleY: .8 }] }}
                        />
                    </View>
                    {timeReminderEnabled && (
                        <TouchableOpacity style={styles.timePickerContainer}>
                            <Ionicons name="time-outline" size={24} color="#2196F3" />
                            <Text style={styles.timeText}>{timeReminder}</Text>
                            <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.3)" />
                        </TouchableOpacity>
                    )}
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>COLOR TAG</Text>
                    <View style={styles.colorTagContainer}>
                        {colors.map((color) => (
                            <TouchableOpacity
                                key={color}
                                style={[
                                    styles.colorOption,
                                    { backgroundColor: color },
                                    selectedColor === color && styles.selectedColorOption,
                                ]}
                                onPress={() => setSelectedColor(color)}
                            />
                        ))}
                    </View>
                </View>

                <TouchableOpacity style={styles.createHabitButton} onPress={handleCreateHabit}>
                    <Text style={styles.createHabitButtonText}>Set Habit</Text>
                </TouchableOpacity>
            </ScrollView>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    customHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingBottom: 15,
        backgroundColor: 'transparent',
    },
    closeButton: {
        padding: 8,
    },
    headerTitleText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    createBtn: {
        backgroundColor: 'rgba(33, 150, 243, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    createBtnText: {
        color: '#2196F3',
        fontWeight: 'bold',
        fontSize: 14,
    },
    scrollViewContent: {
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    section: {
        marginBottom: 30,
    },
    label: {
        color: 'rgba(255,255,255,0.4)',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1.2,
        marginBottom: 12,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    input: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        paddingHorizontal: 18,
        paddingVertical: 16,
        color: '#fff',
        fontSize: 18,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginBottom: 12,
        width: '48%',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    categoryText: {
        color: '#fff',
        marginLeft: 10,
        fontSize: 15,
        fontWeight: '600',
    },
    selectedCategoryText: {
        color: '#fff',
    },
    segmentedControl: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 12,
        padding: 4,
    },
    segmentedControlOption: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    selectedSegmentedControlOption: {
        backgroundColor: '#2196F3',
    },
    segmentedControlText: {
        color: 'rgba(255,255,255,0.5)',
        fontSize: 14,
        fontWeight: '600',
    },
    selectedSegmentedControlText: {
        color: '#fff',
    },
    timePickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginTop: 5,
    },
    timeText: {
        color: '#fff',
        fontSize: 16,
        marginLeft: 12,
        flex: 1,
        fontWeight: '500',
    },
    colorTagContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
    },
    colorOption: {
        width: 34,
        height: 34,
        borderRadius: 17,
        marginBottom: 10,
        borderWidth: 3,
        borderColor: 'transparent',
    },
    selectedColorOption: {
        borderColor: 'rgba(255,255,255,0.3)',
        transform: [{ scale: 1.1 }],
    },
    createHabitButton: {
        backgroundColor: '#2196F3',
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 10,
        ...Platform.select({
            ios: {
                shadowColor: '#2196F3',
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 12,
            },
            android: {
                elevation: 6,
            },
        }),
    },
    createHabitButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});
