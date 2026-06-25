import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  Image,
  Animated,
} from 'react-native';
import { theme } from '../theme/theme';
import { usePresentation } from '../context/PresentationContext';

const AuthScreen = ({ navigation }: any) => {
  const { setUserName } = usePresentation();
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Entrance animations
  const logoAnim = useRef(new Animated.Value(0)).current;
  const formAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(logoAnim, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(formAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleAuth = () => {
    if (!email || !password || (isSigningUp && !name)) {
      Alert.alert('Missing info', 'Please fill in all required fields.');
      return;
    }
    if (isSigningUp && password !== confirmPassword) {
      Alert.alert('Password mismatch', 'Please make sure the passwords match.');
      return;
    }
    setUserName(isSigningUp && name ? name : email.split('@')[0]);
    navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={theme.colors.background} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>

          {/* Logo + Tagline */}
          <Animated.View
            style={[
              styles.logoSection,
              {
                opacity: logoAnim,
                transform: [{ translateY: logoAnim.interpolate({ inputRange: [0, 1], outputRange: [-30, 0] }) }],
              },
            ]}
          >
            <Image
              source={require('../assets/logo1.png')}
              style={styles.logo}
              resizeMode="contain"
            />
            <Text style={styles.tagline}>schedule your time</Text>
          </Animated.View>

          {/* Form Card */}
          <Animated.View
            style={[
              styles.card,
              {
                opacity: formAnim,
                transform: [{ translateY: formAnim.interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }],
              },
            ]}
          >
            <Text style={styles.title}>{isSigningUp ? 'Create Account' : 'Welcome Back'}</Text>
            <Text style={styles.subtitle}>
              {isSigningUp
                ? 'Sign up to plan your week and manage your schedule.'
                : 'Log in to continue organizing your schedule.'}
            </Text>

            {isSigningUp && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Full name"
                  placeholderTextColor={theme.colors.textDim}
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  returnKeyType="next"
                />
              </View>
            )}

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                placeholder="you@example.com"
                placeholderTextColor={theme.colors.textDim}
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
                returnKeyType="next"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter password"
                placeholderTextColor={theme.colors.textDim}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
                returnKeyType={isSigningUp ? 'next' : 'done'}
              />
            </View>

            {isSigningUp && (
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm Password</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Repeat password"
                  placeholderTextColor={theme.colors.textDim}
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  returnKeyType="done"
                />
              </View>
            )}

            <TouchableOpacity style={styles.actionButton} onPress={handleAuth} activeOpacity={0.85}>
              <Text style={styles.actionLabel}>{isSigningUp ? 'Sign Up' : 'Log In'}</Text>
            </TouchableOpacity>

            <View style={styles.switchRow}>
              <Text style={styles.switchText}>
                {isSigningUp ? 'Already have an account?' : 'New to Chronova?'}
              </Text>
              <TouchableOpacity onPress={() => setIsSigningUp(prev => !prev)} activeOpacity={0.7}>
                <Text style={styles.switchAction}>{isSigningUp ? 'Log in' : 'Sign up'}</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>By continuing, you agree to our Terms and Privacy Policy.</Text>
          </View>

        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  container: { flexGrow: 1, padding: theme.spacing.xl, justifyContent: 'center' },
  inner: { flex: 1, justifyContent: 'center' },

  // Logo
  logoSection: { alignItems: 'center', marginBottom: theme.spacing.xl },
  logo: { width: 140, height: 140, marginBottom: theme.spacing.sm },
  tagline: {
    fontSize: theme.fontSize.sm,
    color: '#4FC3F7',
    fontWeight: '600',
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginTop: 4,
  },

  // Card
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: 24,
    padding: theme.spacing.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  title: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.extraBold,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  subtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.xl,
    lineHeight: 20,
  },

  // Inputs
  inputGroup: { marginBottom: theme.spacing.md },
  label: { color: theme.colors.textMuted, marginBottom: theme.spacing.xs, fontSize: theme.fontSize.sm },
  input: {
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.fontSize.md,
  },

  // Button
  actionButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.borderRadius.full,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  actionLabel: { color: '#fff', fontSize: theme.fontSize.md, fontWeight: theme.fontWeight.bold },

  // Switch
  switchRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: theme.spacing.sm },
  switchText: { color: theme.colors.textMuted, fontSize: theme.fontSize.sm },
  switchAction: { color: theme.colors.secondary, fontSize: theme.fontSize.sm, fontWeight: theme.fontWeight.semiBold },

  // Footer
  footer: { marginTop: theme.spacing.xl, alignItems: 'center', paddingHorizontal: theme.spacing.sm },
  footerText: { color: theme.colors.textDim, fontSize: theme.fontSize.xs, textAlign: 'center', lineHeight: 18 },
});

export default AuthScreen;
