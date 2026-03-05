// app/auth.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { ArrowRight, Lock, Mail, User } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform,
  SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View
} from 'react-native';
import { useLanguage } from './_hooks/useLanguage';
import { auth } from './_services/firebase';

export default function AuthScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async () => {
    if (!email || !password) {
      setError(t.email + ' ve ' + t.password + ' zorunlu!');
      return;
    }
    if (!isLogin && !name) {
      setError(t.name + ' zorunlu!');
      return;
    }

    setLoading(true);
    setError('');

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      router.replace('/(tabs)');
    } catch (e: any) {
      const code = e.code;
      if (code === 'auth/user-not-found' || code === 'auth/wrong-password' || code === 'auth/invalid-credential') {
        setError('E-posta veya şifre hatalı.');
      } else if (code === 'auth/email-already-in-use') {
        setError('Bu e-posta zaten kayıtlı.');
      } else if (code === 'auth/weak-password') {
        setError('Şifre en az 6 karakter olmalı.');
      } else if (code === 'auth/invalid-email') {
        setError('Geçersiz e-posta adresi.');
      } else {
        setError('Bir hata oluştu: ' + code);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#0A0F1E', '#0F172A', '#0A1628']} style={StyleSheet.absoluteFill} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.inner}>

        {/* Başlık */}
        <View style={styles.header}>
          <Text style={styles.title}>{isLogin ? t.loginTitle : t.registerTitle}</Text>
          <Text style={styles.subtitle}>Lotify</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {!isLogin && (
            <View style={styles.inputWrapper}>
              <User size={18} color="#64748B" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder={t.name}
                placeholderTextColor="#475569"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>
          )}

          <View style={styles.inputWrapper}>
            <Mail size={18} color="#64748B" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder={t.email}
              placeholderTextColor="#475569"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputWrapper}>
            <Lock size={18} color="#64748B" style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder={t.password}
              placeholderTextColor="#475569"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Hata mesajı */}
          {error !== '' && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          {/* Giriş / Kayıt butonu */}
          <TouchableOpacity style={styles.buttonWrapper} onPress={handleAuth} disabled={loading} activeOpacity={0.85}>
            <LinearGradient colors={['#2563EB', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.button}>
              {loading
                ? <ActivityIndicator color="white" />
                : <>
                    <Text style={styles.buttonText}>{isLogin ? t.signIn : t.signUp}</Text>
                    <ArrowRight size={20} color="white" />
                  </>
              }
            </LinearGradient>
          </TouchableOpacity>

          {/* Geçiş */}
          <TouchableOpacity style={styles.switchRow} onPress={() => { setIsLogin(!isLogin); setError(''); }}>
            <Text style={styles.switchText}>
              {isLogin ? 'Hesabın yok mu? ' : 'Zaten hesabın var mı? '}
              <Text style={styles.switchLink}>{isLogin ? t.signUp : t.signIn}</Text>
            </Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 28, fontWeight: '800', color: 'white', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#475569' },
  form: { gap: 14 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 16, borderWidth: 1, borderColor: '#1E293B', paddingHorizontal: 16, height: 56 },
  inputIcon: { marginRight: 12 },
  input: { flex: 1, color: 'white', fontSize: 15 },
  errorBox: { backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)' },
  errorText: { color: '#EF4444', fontSize: 13, textAlign: 'center' },
  buttonWrapper: { borderRadius: 16, overflow: 'hidden', marginTop: 6 },
  button: { height: 56, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  buttonText: { color: 'white', fontSize: 17, fontWeight: '700' },
  switchRow: { alignItems: 'center', marginTop: 8 },
  switchText: { color: '#64748B', fontSize: 14 },
  switchLink: { color: '#60A5FA', fontWeight: '700' },
});