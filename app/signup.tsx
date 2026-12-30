
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { signUp } from '@/src/services/authService';
import { colors, spacing, radius, typography } from '@/src/theme';

export default function SignupScreen() {
    const router = useRouter();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSignup = async () => {
        if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
            Alert.alert('Missing details', 'Please fill in all fields.');
            return;
        }

        if (password.length < 6) {
            Alert.alert('Weak password', 'Password must contain at least 6 characters.');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Password mismatch', 'Your passwords do not match.');
            return;
        }

        try {
            setLoading(true);

            const data = await signUp(email.trim(), password, fullName.trim());

            if (data.session) {
                Alert.alert('Welcome to LifeOS!', 'Your account has been created.');
                router.replace('/(tabs)');
            } else {
                Alert.alert(
                    'Verify your email',
                    'Your account was created. Please verify your email before logging in.',
                    [{ text: 'OK', onPress: () => router.replace('/login') }]
                );
            }
        } catch (error) {
            Alert.alert(
                'Signup failed',
                error instanceof Error ? error.message : 'Something went wrong.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safe}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.container}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.header}>
                        <Text style={styles.logo}>LifeOS</Text>
                        <Text style={typography.h1}>Create Account</Text>
                        <Text style={typography.bodySecondary}>
                            Start building a more intentional life.
                        </Text>
                    </View>

                    <View style={styles.form}>
                        <Text style={styles.label}>Full Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your full name"
                            placeholderTextColor={colors.textSecondary}
                            value={fullName}
                            onChangeText={setFullName}
                            autoCapitalize="words"
                        />

                        <Text style={styles.label}>Email Address</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Enter your email"
                            placeholderTextColor={colors.textSecondary}
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            autoCorrect={false}
                        />

                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Create a password"
                            placeholderTextColor={colors.textSecondary}
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                        />

                        <Text style={styles.label}>Confirm Password</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Confirm your password"
                            placeholderTextColor={colors.textSecondary}
                            value={confirmPassword}
                            onChangeText={setConfirmPassword}
                            secureTextEntry
                        />

                        <Pressable
                            style={[styles.signupButton, loading && { opacity: 0.6 }]}
                            onPress={handleSignup}
                            disabled={loading}
                        >
                            <Text style={styles.signupButtonText}>
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </Text>
                        </Pressable>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>Already have an account?</Text>
                        <Pressable onPress={() => router.replace('/login')}>
                            <Text style={styles.loginLink}>Sign In</Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: colors.background,
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.xl,
        gap: spacing.xxl,
    },
    header: {
        gap: spacing.md,
    },
    logo: {
        fontSize: 32,
        fontWeight: '800',
        color: colors.purpleLight,
    },
    form: {
        gap: spacing.md,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    input: {
        height: 54,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        paddingHorizontal: spacing.base,
        color: colors.textPrimary,
        fontSize: 15,
    },
    signupButton: {
        height: 54,
        backgroundColor: colors.purple,
        borderRadius: radius.lg,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: spacing.md,
    },
    signupButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: spacing.xs,
    },
    footerText: {
        color: colors.textSecondary,
        fontSize: 14,
    },
    loginLink: {
        color: colors.purpleLight,
        fontWeight: '700',
        fontSize: 14,
    },
});
