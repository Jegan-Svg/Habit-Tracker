import React, { useEffect, useMemo } from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@/context/ThemeContext';

export default function Index() {
  const router = useRouter();
  const { colors } = useTheme();
  
  const styles = useMemo(() => getStyles(colors), [colors]);

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/(auth)/onboarding');
    }, 1750); // Navigate after 1.75 seconds (between 1.5 and 2 seconds)

    return () => clearTimeout(timer); // Clear timeout if component unmounts
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/icon.png')} style={styles.logo} />
      <Text style={styles.title}>Habitly</Text>
      <Text style={styles.tagline}>PRODUCTIVITY & WELLNESS</Text>
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background, 
    padding: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colors.text, 
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: colors.textSecondary, 
    letterSpacing: 1.5,
  },
});
