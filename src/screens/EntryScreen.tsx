import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Animated, KeyboardAvoidingView,
  Platform, StatusBar,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import colors from '../constants/colors';
import { RootStackParamList } from '../types';
import { useApp } from '../context/AppContext';
import { saveNickname, getNickname } from '../utils/storage';

type Props = NativeStackScreenProps<RootStackParamList, 'Entry'>;

export default function EntryScreen({ navigation }: Props) {
  const { setNickname } = useApp();
  const [input, setInput]   = useState('');
  const [error, setError]   = useState('');

  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const logoScale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    // Auto-login se nickname já salvo
    getNickname().then((saved) => {
      if (saved) {
        setNickname(saved);
        navigation.replace('Dashboard');
      }
    });

    // Animação de entrada
    Animated.parallel([
      Animated.timing(fadeAnim,  { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, friction: 7, tension: 60, useNativeDriver: true }),
      Animated.spring(logoScale, { toValue: 1, friction: 5, tension: 50, useNativeDriver: true }),
    ]).start();
  }, []);

  async function handleEnter() {
    const trimmed = input.trim();
    if (trimmed.length < 3) {
      setError('O nickname deve ter pelo menos 3 caracteres.');
      return;
    }
    setError('');
    setNickname(trimmed);
    await saveNickname(trimmed);
    navigation.replace('Dashboard');
  }

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" backgroundColor={colors.bgPrimary} />

      <Animated.View
        style={[styles.center, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
      >
        {/* Logo */}
        <Animated.View style={[styles.logoWrap, { transform: [{ scale: logoScale }] }]}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoEmoji}>💬</Text>
          </View>
          <View style={styles.logoBadge}>
            <Text style={styles.logoBadgeText}>Opina-Aí</Text>
          </View>
        </Animated.View>

        <Text style={styles.title}>Sua voz{'\n'}importa.</Text>
        <Text style={styles.subtitle}>
          Dê sugestões anônimas para sua instituição de ensino.
        </Text>

        {/* Input */}
        <View style={styles.inputWrap}>
          <Text style={styles.inputLabel}>Escolha seu nickname</Text>
          <View style={[styles.inputRow, !!error && styles.inputRowError]}>
            <Text style={styles.inputAt}>@</Text>
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={(t) => { setInput(t); setError(''); }}
              placeholder="ex: estudante_42"
              placeholderTextColor={colors.textMuted}
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={20}
              returnKeyType="done"
              onSubmitEditing={handleEnter}
            />
            <Text style={styles.charCount}>{input.length}/20</Text>
          </View>
          {!!error && <Text style={styles.errorText}>{error}</Text>}
        </View>

        {/* Button */}
        <TouchableOpacity onPress={handleEnter} style={styles.btn} activeOpacity={0.85}>
          <Text style={styles.btnText}>Entrar →</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>Nenhum cadastro necessário. 100% anônimo.</Text>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
    justifyContent: 'center',
  },
  center: {
    paddingHorizontal: 28,
    alignItems: 'center',
  },
  logoWrap: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.bgCard,
    borderWidth: 2,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  logoEmoji: { fontSize: 36 },
  logoBadge: {
    backgroundColor: colors.accent,
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 20,
  },
  logoBadgeText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },
  title: {
    color: colors.text,
    fontSize: 38,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 44,
    marginBottom: 12,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  inputWrap: {
    width: '100%',
    marginBottom: 16,
  },
  inputLabel: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    paddingHorizontal: 14,
  },
  inputRowError: {
    borderColor: colors.dislike,
  },
  inputAt: {
    color: colors.accentLight,
    fontSize: 18,
    fontWeight: '700',
    marginRight: 6,
  },
  input: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    paddingVertical: 14,
    fontWeight: '500',
  },
  charCount: {
    color: colors.textMuted,
    fontSize: 11,
  },
  errorText: {
    color: colors.dislike,
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  btn: {
    width: '100%',
    backgroundColor: colors.accent,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  btnText: {
    color: '#fff',
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 0.5,
  },
  hint: {
    color: colors.textMuted,
    fontSize: 12,
    textAlign: 'center',
  },
});
