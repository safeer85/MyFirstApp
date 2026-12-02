import { useState } from 'react';
import { Alert } from 'react-native';
import { signIn, signUp } from '../services/authService';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function useAuthForm(mode, onAuthenticated) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [user, setUser] = useState(null);

  async function submit() {
    if (mode === 'signUp' && !name.trim()) {
      Alert.alert('Name required', 'Enter your name to create an account.');
      return;
    }
    if (!emailPattern.test(email.trim())) {
      Alert.alert('Check your email', 'Enter a valid email address.');
      return;
    }
    if (password.length < 8) {
      Alert.alert('Password too short', 'Use at least 8 characters.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = mode === 'signUp'
        ? await signUp({ name: name.trim(), email: email.trim(), password })
        : await signIn({ email: email.trim(), password });
      setUser(result);
      onAuthenticated?.(result);
    } catch (error) {
      Alert.alert('Unable to continue', error.message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    isSubmitting,
    user,
    signOut: () => setUser(null),
    submit,
  };
}






