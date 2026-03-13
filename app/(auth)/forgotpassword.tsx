import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

const ForgotPasswordScreen: React.FC = () => {
    const router = useRouter();
    const { colors } = useTheme();
    const [email, setEmail] = useState<string>('');
    const [emailError, setEmailError] = useState<string>('');
    const [resetLinkSent, setResetLinkSent] = useState<boolean>(false);

    const styles = useMemo(() => getStyles(colors), [colors]);

    const validateEmail = (email: string) => {
        if (!email) {
            return 'Email is required.';
        }
        const emailRegex = /^[\S+@\S+\.\S+]$/;
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email address.';
        }
        return '';
    };

    const handleSendResetLink = () => {
        const error = validateEmail(email);
        if (error) {
            setEmailError(error);
            setResetLinkSent(false);
            return;
        }
        setEmailError('');
        setResetLinkSent(true);
        // Mock API call
        console.log('Sending reset link to:', email);
        setTimeout(() => {
            setResetLinkSent(false);
            router.push('/(auth)/login');
        }, 3000);
    };

    return (
        <LinearGradient
            colors={colors.gradient as any}
            style={styles.container}
        >
            <KeyboardAvoidingView
                style={styles.keyboardAvoidingContainer}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>

                    <View style={styles.header}>
                        <FontAwesome name="check-circle" size={60} color={colors.primary} style={styles.appIcon} />
                        <Text style={styles.title}>Reset your password</Text>
                        <Text style={styles.subtitle}>We’ll send you a link to reset your password.</Text>
                    </View>

                    <View style={styles.formContainer}>
                        <TextInput
                            style={[styles.input, emailError ? styles.inputError : null]}
                            placeholder="Enter your email"
                            placeholderTextColor={colors.textMuted}
                            value={email}
                            onChangeText={(text) => {
                                setEmail(text);
                                setEmailError('');
                            }}
                            onBlur={() => setEmailError(validateEmail(email))}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}

                        <TouchableOpacity
                            style={[styles.sendButton, (!email || emailError) && styles.sendButtonDisabled]}
                            onPress={handleSendResetLink}
                            disabled={!email || !!emailError}
                        >
                            <Text style={styles.sendButtonText}>
                                {resetLinkSent ? 'Link Sent!' : 'Send Reset Link'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </LinearGradient>
    );
};

const getStyles = (colors: any) => StyleSheet.create({
    container: {
        flex: 1,
    },
    keyboardAvoidingContainer: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: 25,
        paddingVertical: 40,
    },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 25,
        zIndex: 1,
    },
    header: {
        marginBottom: 40,
        alignItems: 'center',
    },
    appIcon: {
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
    },
    formContainer: {
        width: '100%',
        marginBottom: 30,
    },
    input: {
        backgroundColor: colors.surface,
        color: colors.text,
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 8,
        fontSize: 16,
        marginBottom: 15,
        width: '100%',
    },
    errorText: {
        color: colors.error,
        fontSize: 12,
        marginBottom: 10,
        textAlign: 'left',
        alignSelf: 'flex-start',
    },
    inputError: {
        borderColor: colors.error,
        borderWidth: 1,
    },
    sendButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 30,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginBottom: 20,
    },
    sendButtonDisabled: {
        backgroundColor: colors.primary + '80',
    },
    sendButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default ForgotPasswordScreen;