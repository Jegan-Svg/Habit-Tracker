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
import { Ionicons, AntDesign, FontAwesome } from '@expo/vector-icons';
import { useTheme } from '@/context/ThemeContext';

const RegisterScreen: React.FC = () => {
    const router = useRouter();
    const { colors } = useTheme();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [confirmPassword, setConfirmPassword] = useState<string>('');
    const [emailError, setEmailError] = useState<string>('');
    const [passwordError, setPasswordError] = useState<string>('');
    const [confirmPasswordError, setConfirmPasswordError] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [emailTouched, setEmailTouched] = useState<boolean>(false);

    const styles = useMemo(() => getStyles(colors), [colors]);

    const handleCreateAccount = () => {
        setEmailError('');
        setPasswordError('');
        setConfirmPasswordError('');

        const emailErrorMsg = validateEmail(email.trim());
        const passwordErrorMsg = validatePassword(password);
        const confirmPasswordErrorMsg = validateConfirmPassword(password, confirmPassword);

        if (emailErrorMsg || passwordErrorMsg || confirmPasswordErrorMsg) {
            setEmailError(emailErrorMsg);
            setPasswordError(passwordErrorMsg);
            setConfirmPasswordError(confirmPasswordErrorMsg);
            return;
        }
        setEmailError('');
        setPasswordError('');
        setConfirmPasswordError('');
        router.push('/(tabs)/home');
    };

    const validateEmail = (email: string) => {
        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            return 'Email is required.';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            return 'Please enter a valid email address.';
        }
        return '';
    };

    const validatePassword = (password: string) => {
        if (!password) {
            return 'Password is required.';
        }
        if (password.length < 6) {
            return 'Password must be at least 6 characters.';
        }
        return '';
    };

    const validateConfirmPassword = (password: string, confirmPassword: string) => {
        if (!confirmPassword) {
            return 'Confirm Password is required.';
        }
        if (password !== confirmPassword) {
            return 'Passwords do not match.';
        }
        return '';
    };

    const handleLogin = () => {
        router.push('/(auth)/login');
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
                        <Text style={styles.title}>Start your journey</Text>
                        <Text style={styles.subtitle}>Build better habits, one day at a time.</Text>
                    </View>

                    <View style={styles.authOptionsContainer}>
                        <TouchableOpacity style={styles.googleButton}>
                            <AntDesign name="google" size={20} color="#fff" style={styles.buttonIcon} />
                            <Text style={styles.googleButtonText}>Continue with Google</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.appleButton}>
                            <FontAwesome name="apple" size={20} color="#000" style={styles.buttonIcon} />
                            <Text style={styles.appleButtonText}>Continue with Apple</Text>
                        </TouchableOpacity>

                        <View style={styles.dividerContainer}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerText}>OR USE EMAIL</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        <TextInput
                            style={[styles.input, emailTouched && emailError ? styles.inputError : null]}
                            placeholder="Enter your email"
                            placeholderTextColor={colors.textMuted}
                            value={email}
                            onBlur={() => setEmailTouched(true)}
                            onChangeText={(text) => {
                                setEmail(text);
                                setEmailError('');
                                if (emailTouched) {
                                    setEmailError(validateEmail(text));
                                }
                            }}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        {emailTouched && emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
                        <View style={styles.passwordInputContainer}>
                            <TextInput
                                style={[styles.passwordInput, passwordError ? styles.inputError : null]}
                                placeholder="Create a password"
                                placeholderTextColor={colors.textMuted}
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    setPasswordError('');
                                }}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.passwordVisibilityToggle}
                            >
                                <Ionicons
                                    name={showPassword ? 'eye-off' : 'eye'}
                                    size={20}
                                    color={colors.textMuted}
                                />
                            </TouchableOpacity>
                        </View>
                        {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

                        <View style={styles.passwordInputContainer}>
                            <TextInput
                                style={[styles.passwordInput, confirmPasswordError ? styles.inputError : null]}
                                placeholder="Confirm password"
                                placeholderTextColor={colors.textMuted}
                                value={confirmPassword}
                                onChangeText={(text) => {
                                    setConfirmPassword(text);
                                    setConfirmPasswordError('');
                                }}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.passwordVisibilityToggle}
                            >
                                <Ionicons
                                    name={showPassword ? 'eye-off' : 'eye'}
                                    size={20}
                                    color={colors.textMuted}
                                />
                            </TouchableOpacity>
                        </View>
                        {confirmPasswordError ? <Text style={styles.errorText}>{confirmPasswordError}</Text> : null}
                    </View>

                    <View style={styles.bottomContainer}>
                        <TouchableOpacity
                            style={styles.createAccountButton}
                            onPress={handleCreateAccount}
                            disabled={false}
                        >
                            <Text style={styles.createAccountButtonText}>Create Account</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleLogin}>
                            <Text style={styles.loginText}>
                                Already have an account? <Text style={styles.loginLink}>Log in</Text>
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
    authOptionsContainer: {
        width: '100%',
        marginBottom: 30,
    },
    googleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#4285F4',
        paddingVertical: 15,
        borderRadius: 8,
        marginBottom: 15,
    },
    appleButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#ffffff',
        paddingVertical: 15,
        borderRadius: 8,
        marginBottom: 30,
    },
    buttonIcon: {
        marginRight: 10,
    },
    googleButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    appleButtonText: {
        color: '#000000',
        fontSize: 16,
        fontWeight: 'bold',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.surface,
    },
    dividerText: {
        color: colors.textSecondary,
        marginHorizontal: 15,
        fontSize: 14,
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
    passwordInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 8,
        marginBottom: 25,
        width: '100%',
    },
    passwordInput: {
        flex: 1,
        color: colors.text,
        paddingHorizontal: 18,
        paddingVertical: 14,
        fontSize: 16,
    },
    passwordVisibilityToggle: {
        padding: 10,
    },
    bottomContainer: {
        marginTop: 'auto',
        alignItems: 'center',
    },
    createAccountButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 30,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginBottom: 20,
    },
    createAccountButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    loginText: {
        color: colors.textSecondary,
        fontSize: 15,
    },
    loginLink: {
        color: colors.primary,
        fontWeight: 'bold',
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
    createAccountButtonDisabled: {
        backgroundColor: colors.primary + '80',
    },
});

export default RegisterScreen;
