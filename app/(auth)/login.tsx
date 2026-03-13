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
import { useUser } from '@/context/UserContext';

const LoginScreen: React.FC = () => {
    const router = useRouter();
    const { colors } = useTheme();
    const { setEmail: setGlobalEmail } = useUser();
    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [emailError, setEmailError] = useState<string>('');
    const [passwordError, setPasswordError] = useState<string>('');
    const [showPassword, setShowPassword] = useState<boolean>(false);

    const styles = useMemo(() => getStyles(colors), [colors]);

    const handleLogin = () => {
        const emailErrorMsg = validateEmail(email);
        const passwordErrorMsg = validatePassword(password);

        if (emailErrorMsg || passwordErrorMsg) {
            setEmailError(emailErrorMsg);
            setPasswordError(passwordErrorMsg);
            return;
        }
        setEmailError('');
        setPasswordError('');
        
        // Save the email to our global context to trigger mock data loading
        setGlobalEmail(email);
        
        router.push('/(tabs)/home');
    };

    const validateEmail = (email: string) => {
        if (!email) {
            return 'Email is required.';
        }
        const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
        if (!emailRegex.test(email)) {
            return 'Please enter a valid email address.';
        }
        return '';
    };

    const validatePassword = (password: string) => {
        if (!password) {
            return 'Password is required.';
        }
        return '';
    };

    const handleSignUp = () => {
        router.push('/(auth)/register');
    };

    const handleForgotPassword = () => {
        router.push('/(auth)/forgotpassword');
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
                        <Text style={styles.title}>Welcome back</Text>
                        <Text style={styles.subtitle}>Let’s continue building better habits.</Text>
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
                        <View style={styles.passwordInputContainer}>
                            <TextInput
                                style={[styles.passwordInput, passwordError ? styles.inputError : null]}
                                placeholder="Enter your password"
                                placeholderTextColor={colors.textMuted}
                                value={password}
                                onChangeText={(text) => {
                                    setPassword(text);
                                    setPasswordError('');
                                }}
                                onBlur={() => setPasswordError(validatePassword(password))}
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
                        <TouchableOpacity onPress={handleForgotPassword} style={styles.forgotPasswordButton}>
                            <Text style={styles.forgotPasswordText}>Forgot password?</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.bottomContainer}>
                        <TouchableOpacity
                            style={[styles.loginButton, (!email || !password || emailError || passwordError) && styles.loginButtonDisabled]}
                            onPress={handleLogin}
                            disabled={!email || !password || !!emailError || !!passwordError}
                        >
                            <Text style={styles.loginButtonText}>Log In</Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleSignUp}>
                            <Text style={styles.signUpText}>
                                Don't have an account? <Text style={styles.signUpLink}>Sign up</Text>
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
        marginBottom: 10, // Adjusted for forgot password button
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
    forgotPasswordButton: {
        alignSelf: 'flex-end',
        marginBottom: 25,
    },
    forgotPasswordText: {
        color: colors.primary,
        fontSize: 14,
        fontWeight: 'bold',
    },
    bottomContainer: {
        marginTop: 'auto',
        alignItems: 'center',
    },
    loginButton: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 30,
        borderRadius: 8,
        width: '100%',
        alignItems: 'center',
        marginBottom: 20,
    },
    loginButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    signUpText: {
        color: colors.textSecondary,
        fontSize: 15,
    },
    signUpLink: {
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
    loginButtonDisabled: {
        backgroundColor: colors.primary + '80', // using a little alpha channel over primary
    },
});

export default LoginScreen;
