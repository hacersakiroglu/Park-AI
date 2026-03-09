// app/auth.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc, getFirestore, setDoc } from 'firebase/firestore';
import { Lock, Mail } from 'lucide-react-native';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { app } from './_services/firebase';
import { useAppStore } from './_store/useAppStore';

const auth = getAuth(app);
const db = getFirestore(app);

export default function AuthScreen() {
  const router = useRouter();
  const { setUserName, setUserRole } = useAppStore();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) { setError('E-posta ve şifre zorunlu!'); return; }
    setError(''); setLoading(true);
    try {
      if (isLogin) {
        // Giriş yap
        const cred = await signInWithEmailAndPassword(auth, email, password);
        setUserName(cred.user.email || '');

        // Firestore'dan rolü oku
        const userDoc = await getDoc(doc(db, 'users', cred.user.uid));
        const role = userDoc.exists() ? (userDoc.data().role || 'customer') : 'customer';
        await setUserRole(role);

      } else {
        // Kayıt ol
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        setUserName(cred.user.email || '');

        // Yeni kullanıcıya varsayılan 'customer' rolü ata
        await setDoc(doc(db, 'users', cred.user.uid), {
          email: cred.user.email,
          role: 'customer',
          createdAt: new Date().toISOString(),
        });
        setUserRole('customer');
      }

      router.replace('/(tabs)');
    } catch (e: any) {
      const msg: Record<string, string> = {
        'auth/user-not-found': 'Kullanıcı bulunamadı',
        'auth/wrong-password': 'Hatalı şifre',
        'auth/email-already-in-use': 'Bu e-posta zaten kayıtlı',
        'auth/invalid-email': 'Geçersiz e-posta',
        'auth/weak-password': 'Şifre en az 6 karakter olmalı',
        'auth/invalid-credential': 'E-posta veya şifre hatalı',
      };
      setError(msg[e.code] || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#060B18', '#0A0F1E', '#080D1A']} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.inner}>

          <View style={styles.header}>
            <Text style={styles.title}>{isLogin ? 'Tekrar Hoş Geldin' : 'Hesap Oluştur'}</Text>
            <Text style={styles.subtitle}>ParkAI</Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputRow}>
              <Mail size={18} color="#475569" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="E-posta Adresi"
                placeholderTextColor="#475569"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputRow}>
              <Lock size={18} color="#475569" style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Şifre"
                placeholderTextColor="#475569"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <TouchableOpacity onPress={handleAuth} activeOpacity={0.9} style={styles.btnWrap} disabled={loading}>
              <LinearGradient colors={['#2563EB', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.button}>
                <Text style={styles.buttonText}>{loading ? 'Lütfen bekle...' : isLogin ? 'Giriş Yap →' : 'Kayıt Ol →'}</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => { setIsLogin(!isLogin); setError(''); }}>
              <Text style={styles.switchText}>
                {isLogin ? 'Hesabın yok mu? ' : 'Zaten hesabın var mı? '}
                <Text style={styles.switchLink}>{isLogin ? 'Kayıt Ol' : 'Giriş Yap'}</Text>
              </Text>
            </TouchableOpacity>
          </View>

        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1 },
  inner: { flex: 1, justifyContent: 'center', paddingHorizontal: 28 },
  header: { marginBottom: 36, alignItems: 'center' },
  title: { fontSize: 28, fontWeight: '800', color: 'white', marginBottom: 6 },
  subtitle: { fontSize: 15, color: '#475569' },
  form: { gap: 14 },
  inputRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', borderRadius: 16, borderWidth: 1, borderColor: '#1E293B', paddingHorizontal: 16, height: 54 },
  inputIcon: { marginRight: 10 },
  input: { flex: 1, color: 'white', fontSize: 15 },
  errorBox: { backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)' },
  errorText: { color: '#EF4444', fontSize: 13, textAlign: 'center' },
  btnWrap: { borderRadius: 16, overflow: 'hidden' },
  button: { height: 54, alignItems: 'center', justifyContent: 'center' },
  buttonText: { color: 'white', fontSize: 16, fontWeight: '700' },
  switchText: { textAlign: 'center', color: '#475569', fontSize: 14, marginTop: 4 },
  switchLink: { color: '#60A5FA', fontWeight: '600' },
});