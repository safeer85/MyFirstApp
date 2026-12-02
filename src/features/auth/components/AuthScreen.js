import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useAuthForm } from '../hooks/useAuthForm';
import { styles } from './AuthScreen.styles';

export function AuthScreen({ onAuthenticated }) {
  const [mode, setMode] = useState('signIn');
  const isSignUp = mode === 'signUp';
  const form = useAuthForm(mode, onAuthenticated);

  if (form.user) {
    return (
      <View style={[styles.page, styles.centered]}>
        <Text style={styles.title}>Welcome{form.user.name ? `, ${form.user.name}` : ''}!</Text>
        <Text style={styles.subtitle}>Signed in as {form.user.email}</Text>
        <Pressable style={styles.secondaryButton} onPress={form.signOut}>
          <Text style={styles.secondaryButtonText}>Sign out</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.page}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.eyebrow}>MY FIRST APP</Text>
          <Text style={styles.title}>{isSignUp ? 'Create your account' : 'Welcome back'}</Text>
          <Text style={styles.subtitle}>
            {isSignUp ? 'Sign up to get started.' : 'Sign in to continue to your account.'}
          </Text>
        </View>

        {isSignUp && (
          <Field label="Name" value={form.name} onChangeText={form.setName} placeholder="Your name" autoComplete="name" />
        )}
        <Field
          label="Email"
          value={form.email}
          onChangeText={form.setEmail}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <Field
          label="Password"
          value={form.password}
          onChangeText={form.setPassword}
          placeholder="At least 8 characters"
          secureTextEntry
          autoComplete={isSignUp ? 'new-password' : 'current-password'}
        />

        <Pressable
          accessibilityRole="button"
          disabled={form.isSubmitting}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed, form.isSubmitting && styles.disabled]}
          onPress={form.submit}
        >
          {form.isSubmitting ? <ActivityIndicator color="#fff" /> : (
            <Text style={styles.primaryButtonText}>{isSignUp ? 'Create account' : 'Sign in'}</Text>
          )}
        </Pressable>

        <View style={styles.switchRow}>
          <Text style={styles.switchText}>{isSignUp ? 'Already have an account?' : "Don't have an account?"}</Text>
          <Pressable onPress={() => setMode(isSignUp ? 'signIn' : 'signUp')} accessibilityRole="button">
            <Text style={styles.link}>{isSignUp ? 'Sign in' : 'Sign up'}</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...inputProps}
        style={styles.input}
        placeholderTextColor="#9AA3B2"
        returnKeyType="done"
      />
    </View>
  );
}



