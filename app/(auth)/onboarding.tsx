import React, { useState, useRef, useMemo } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions, FlatList, NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  key: string;
  image: any;
  headline: string;
  subtitle: string;
}

const slides: OnboardingSlide[] = [
  {
    key: '1',
    image: require('../../assets/images/Screenshot 2026-02-03 152056.png'),
    headline: 'Small steps, big changes.',
    subtitle: 'Build lasting habits with data-driven\ninsights and gentle reminders tailored to your lifestyle.',
  },
  {
    key: '2',
    image: require('../../assets/images/Screenshot 2026-02-03 152056.png'), // Placeholder for now, will update later
    headline: 'Consistency creates results.',
    subtitle: 'Track your daily progress, build powerful streaks, and stay motivated with clear visual feedback every step of the way.',
  },
  {
    key: '3',
    image: require('../../assets/images/Screenshot 2026-02-03 152056.png'), // Placeholder for now, will update later
    headline: 'Understand your progress.',
    subtitle: 'Gain meaningful insights from your habits, discover patterns over time, and optimize your routine for long-term growth.',
  },
];

const OnboardingScreen = () => {
  const router = useRouter();
  const { colors } = useTheme();
  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<OnboardingSlide> | null>(null);

  const styles = useMemo(() => getStyles(colors), [colors]);

  const handleSkip = () => {
    router.replace('/(auth)/login');
  };

  const handleGetStarted = () => {
    // Navigate to the next onboarding page or register
    router.replace('/(auth)/register');
  };

  const handleAlreadyHaveAccount = () => {
    router.replace('/(auth)/login');
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = Math.floor(event.nativeEvent.contentOffset.x / slideSize);
    setActiveIndex(index);
  };

  const renderTextSlide = ({ item }: { item: OnboardingSlide }) => (
    <View style={styles.textSlide}>
      <Text style={styles.headline}>{item.headline}</Text>
      <Text style={styles.subtitle}>{item.subtitle}</Text>
    </View>
  );

  return (
    <LinearGradient
      colors={colors.gradient as any}
      style={styles.container}
    >
      <TouchableOpacity onPress={handleSkip} style={styles.skipButton}>
        <Text style={styles.skipButtonText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.illustrationCard}>
        <Image
          source={slides[0].image} // Static image
          style={styles.illustrationImage}
          resizeMode="contain"
        />
      </View>

      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderTextSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.key}
        style={styles.textFlatList}
        contentContainerStyle={styles.textFlatListContent}
      />

      <View style={styles.paginationContainer}>
        {slides.map((_, index) => (
          <View
            key={index}
            style={[
              styles.paginationDot,
              activeIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity onPress={handleGetStarted} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleAlreadyHaveAccount} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>I already have an account</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 30,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 30,
    zIndex: 1,
  },
  skipButtonText: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  illustrationCard: {
    width: width * 0.9,
    height: width * 0.9 * (2 / 3),
    backgroundColor: '#F7F4EC',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    marginBottom: 30, // Added margin to separate from text slider
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
  },
  headline: {
    color: colors.text,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  paginationContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: colors.primary,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    width: width * 0.8,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    paddingVertical: 10,
  },
  secondaryButtonText: {
    color: colors.textSecondary,
    fontSize: 16,
  },
  textFlatList: {
    flex: 1,
    width: '100%',
  },
  textFlatListContent: {
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1, // Ensures content takes full height when centered
  },
  textSlide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  bottomButtonsContainer: {
    alignItems: 'center',
    paddingBottom: 30,
  },
});

export default OnboardingScreen;
