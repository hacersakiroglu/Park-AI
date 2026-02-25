import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { ArrowRight, Languages, Lock, Mail, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { defaultLanguage, translations } from './_constants/Languages';

export default function AuthScreen() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  
  // Dil yönetimi: Başlangıçta Languages.ts'deki default değeri alır
  const [lang, setLang] = useState<'tr' | 'en'>(defaultLanguage);
  const t = translations[lang];

  // Yazı yazabilmen için gereken state'ler
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        style={styles.flex}
      >
        <View style={styles.content}>
          
          {/* Dil Değiştirme Butonu */}
          <TouchableOpacity 
            style={styles.langBtn} 
            onPress={() => setLang(lang === 'tr' ? 'en' : 'tr')}
          >
            <Languages color="#60A5FA" size={20} />
            <Text style={styles.langText}>{lang.toUpperCase()}</Text>
          </TouchableOpacity>

          <View style={styles.header}>
            <Text style={styles.title}>{isLogin ? t.loginTitle : t.registerTitle}</Text>
          </View>

          <View style={styles.form}>
            {!isLogin && (
              <View style={styles.inputWrapper}>
                <User color="#64748B" size={20} style={styles.icon} />
                <TextInput 
                  placeholder={t.name} 
                  placeholderTextColor="#475569" 
                  style={styles.input}
                  value={fullName}
                  onChangeText={setFullName}
                />
              </View>
            )}

            <View style={styles.inputWrapper}>
              <Mail color="#64748B" size={20} style={styles.icon} />
              <TextInput 
                placeholder={t.email} 
                placeholderTextColor="#475569" 
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
              />
            </View>

            <View style={styles.inputWrapper}>
              <Lock color="#64748B" size={20} style={styles.icon} />
              <TextInput 
                placeholder={t.password} 
                placeholderTextColor="#475569" 
                secureTextEntry 
                style={styles.input}
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <TouchableOpacity 
              style={styles.buttonContainer} 
              onPress={() => router.replace('/(tabs)')}
            >
              <LinearGradient 
                colors={['#2563EB', '#7C3AED']} 
                start={{ x: 0, y: 0 }} 
                end={{ x: 1, y: 0 }} 
                style={styles.button}
              >
                <Text style={styles.buttonText}>{isLogin ? t.signIn : t.signUp}</Text>
                <ArrowRight color="white" size={20} />
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.switchButton} 
            onPress={() => setIsLogin(!isLogin)}
          >
            <Text style={styles.switchText}>
              {isLogin ? t.registerTitle : t.loginTitle}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  flex: { flex: 1 },
  content: { flex: 1, padding: 30, justifyContent: 'center' },
  langBtn: { 
    flexDirection: 'row', 
    alignSelf: 'flex-end', 
    alignItems: 'center', 
    gap: 5, 
    marginBottom: 20 
  },
  langText: { color: 'white', fontWeight: 'bold' },
  header: { marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  form: { gap: 15 },
  inputWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#1E293B', 
    borderRadius: 12, 
    paddingHorizontal: 15, 
    height: 55, 
    borderWidth: 1, 
    borderColor: '#334155' 
  },
  icon: { marginRight: 12 },
  input: { flex: 1, color: 'white', fontSize: 16 },
  buttonContainer: { marginTop: 10, borderRadius: 12, overflow: 'hidden' },
  button: { height: 55, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  switchButton: { marginTop: 25, alignItems: 'center' },
  switchText: { color: '#60A5FA', fontWeight: 'bold' }
});