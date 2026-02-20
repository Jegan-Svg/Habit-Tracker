import React, { useEffect } from 'react';
import { StyleSheet, View, Text, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A1C3C', // Dark background matching a habit tracker app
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
    color: '#E6F4FE', // Light text for contrast
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: '#B0C4DE', // Slightly darker light text
    letterSpacing: 1.5,
  },
});
