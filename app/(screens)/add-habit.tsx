import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Switch, Alert, Platform } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHabits } from '@/context/HabitContext';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { CategoryStyles } from '@/constants/Theme';
import { useTheme } from '@/context/ThemeContext';

const colors = [
    '#FF6347', '#FFD700', '#ADFF2F', '#6495ED',
    '#DA70D6', '#20B2AA', '#FFA07A', '#9370DB',
];

export default function AddNewHabitScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { addHabit } = useHabits();
    const { colors: themeColors } = useTheme();

    const styles = useMemo(() => getStyles(themeColors), [themeColors]);

    const [habitName, setHabitName] = useState<string>('');
    const [selectedCategory, setSelectedCategory] = useState<string>('');
    const [selectedFrequency, setSelectedFrequency] = useState<string>('Daily');
    const [timeReminderEnabled, setTimeReminderEnabled] = useState<boolean>(false);
    const [reminderDate, setReminderDate] = useState<Date>(new Date(new Date().setHours(8, 0, 0, 0)));
    const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
    const [selectedColor, setSelectedColor] = useState<string>('#6495ED');

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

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
            meta: `${selectedFrequency}${timeReminderEnabled ? ` • ${formatTime(reminderDate)}` : ''}`,
            completed: false,
            color: selectedColor,
            history: [],
        };

        addHabit(newHabit);
        router.replace('/home');
    };

    const handleClose = () => {
        router.back();
    };

    return (
        <LinearGradient colors={themeColors.gradient as any} style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            {/* Custom Header */}
            <View style={[styles.customHeader, { paddingTop: insets.top + 10 }]}>
                <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
                    <Ionicons name="close" size={28} color={themeColors.text} />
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
                        placeholderTextColor={themeColors.textSecondary}
                        value={habitName}
                        onChangeText={setHabitName}
                        autoFocus
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>CHOOSE CATEGORY</Text>
                    <View style={styles.categoryGrid}>
                        {Object.entries(CategoryStyles).map(([key, style]) => (
                            <TouchableOpacity
                                key={key}
                                style={[
                                    styles.categoryChip,
                                    selectedCategory === key && { backgroundColor: style.color, borderColor: style.color },
                                ]}
                                onPress={() => setSelectedCategory(key)}>
                                <MaterialCommunityIcons
                                    name={style.icon as React.ComponentProps<typeof MaterialCommunityIcons>['name']}
                                    size={22}
                                    color={selectedCategory === key ? '#fff' : themeColors.textMuted}
                                />
                                <Text
                                    style={[
                                        styles.categoryText,
                                        selectedCategory === key && styles.selectedCategoryText,
                                    ]}>
                                    {key.charAt(0) + key.slice(1).toLowerCase()}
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
                            trackColor={{ false: themeColors.surface, true: themeColors.primary }}
                            thumbColor={timeReminderEnabled ? '#fff' : '#f4f3f4'}
                            ios_backgroundColor={themeColors.surface}
                            onValueChange={setTimeReminderEnabled}
                            value={timeReminderEnabled}
                            style={{ transform: [{ scaleX: .8 }, { scaleY: .8 }] }}
                        />
                    </View>
                    {timeReminderEnabled && (
                        <>
                            <TouchableOpacity
                                style={styles.timePickerContainer}
                                onPress={() => setShowDatePicker(true)}
                            >
                                <Ionicons name="time-outline" size={24} color={themeColors.primary} />
                                <Text style={styles.timeText}>{formatTime(reminderDate)}</Text>
                                <Ionicons name="chevron-forward" size={20} color={themeColors.textSecondary} />
                            </TouchableOpacity>

                            {showDatePicker && (
                                <DateTimePicker
                                    testID="dateTimePicker"
                                    value={reminderDate}
                                    mode="time"
                                    is24Hour={false}
                                    display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                    onChange={(event: DateTimePickerEvent, selectedDate?: Date) => {
                                        if (Platform.OS === 'android') {
                                            setShowDatePicker(false);
                                        }
                                        if (event.type === 'set' && selectedDate) {
                                            setReminderDate(selectedDate);
                                        } else if (event.type === 'dismissed') {
                                            setReminderDate(reminderDate);
                                        } else if (Platform.OS === 'ios' && selectedDate) {
                                            setReminderDate(selectedDate);
                                        }
                                    }}
                                />
                            )}

                            {Platform.OS === 'ios' && showDatePicker && (
                                <TouchableOpacity
                                    style={styles.iosDoneButton}
                                    onPress={() => setShowDatePicker(false)}
                                >
                                    <Text style={styles.iosDoneButtonText}>Done</Text>
                                </TouchableOpacity>
                            )}
                        </>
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

const getStyles = (themeColors: any) => StyleSheet.create({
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
        color: themeColors.text,
        fontSize: 18,
        fontWeight: 'bold',
    },
    createBtn: {
        backgroundColor: themeColors.primary + '33', // 20% opacity primary
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    createBtnText: {
        color: themeColors.primary,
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
        color: themeColors.textSecondary,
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
        backgroundColor: themeColors.surface,
        borderRadius: 16,
        paddingHorizontal: 18,
        paddingVertical: 16,
        color: themeColors.text,
        fontSize: 18,
        borderWidth: 1,
        borderColor: themeColors.background,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    categoryChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: themeColors.surface,
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 16,
        marginBottom: 12,
        width: '48%',
        borderWidth: 1,
        borderColor: themeColors.background,
    },
    categoryText: {
        color: themeColors.text,
        marginLeft: 10,
        fontSize: 15,
        fontWeight: '600',
    },
    selectedCategoryText: {
        color: '#fff',
    },
    segmentedControl: {
        flexDirection: 'row',
        backgroundColor: themeColors.surface,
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
        backgroundColor: themeColors.primary,
    },
    segmentedControlText: {
        color: themeColors.textSecondary,
        fontSize: 14,
        fontWeight: '600',
    },
    selectedSegmentedControlText: {
        color: '#fff',
    },
    timePickerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: themeColors.surface,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        marginTop: 5,
    },
    timeText: {
        color: themeColors.text,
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
        borderColor: themeColors.textMuted,
        transform: [{ scale: 1.1 }],
    },
    createHabitButton: {
        backgroundColor: themeColors.primary,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 10,
        ...Platform.select({
            ios: {
                shadowColor: themeColors.primary,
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
    iosDoneButton: {
        alignItems: 'center',
        paddingVertical: 10,
        backgroundColor: themeColors.primary + '20',
        borderRadius: 12,
        marginTop: 10,
    },
    iosDoneButtonText: {
        color: themeColors.primary,
        fontSize: 16,
        fontWeight: '600',
    },
});
