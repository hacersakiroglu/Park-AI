// app/(tabs)/settings.tsx
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { getAuth, signOut, updatePassword } from 'firebase/auth';
import { Bell, ChevronRight, Globe, Lock, LogOut, Shield, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppStore } from '../_store/useAppStore';

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { userName, userRole } = useAppStore();
  const auth = getAuth();

  const [showApiModal, setShowApiModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [notifications, setNotifications] = useState(true);

  const handleSignOut = () => {
    Alert.alert('Çıkış Yap', 'Hesabından çıkmak istediğine emin misin?', [
      { text: 'İptal', style: 'cancel' },
      { text: 'Çıkış Yap', style: 'destructive', onPress: async () => {
        await signOut(auth);
        router.replace('/splash');
      }},
    ]);
  };

  const handlePasswordChange = async () => {
    if (!newPassword || newPassword.length < 6) {
      Alert.alert('Hata', 'Şifre en az 6 karakter olmalı');
      return;
    }
    try {
      if (auth.currentUser) await updatePassword(auth.currentUser, newPassword);
      Alert.alert('Başarılı', 'Şifren güncellendi');
      setShowPasswordModal(false);
      setNewPassword('');
    } catch {
      Alert.alert('Hata', 'Şifre güncellenemedi. Yeniden giriş yapman gerekebilir.');
    }
  };

  const initials = userName ? userName.substring(0, 2).toUpperCase() : 'PA';
  const roleLabel = userRole === 'security' ? 'Güvenlik Görevlisi' : 'Müşteri';
  const roleColor = userRole === 'security' ? '#F59E0B' : '#10B981';

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

        {/* Profil Kartı */}
        <View style={styles.profileCard}>
          <LinearGradient colors={['#1E3A8A', '#1E293B']} style={[StyleSheet.absoluteFill, { borderRadius: 24 }]} />
          <View style={styles.profileRow}>
            <View style={styles.avatar}>
              <LinearGradient colors={['#2563EB', '#7C3AED']} style={[StyleSheet.absoluteFill, { borderRadius: 32 }]} />
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{userName || 'Kullanıcı'}</Text>
              <View style={[styles.roleBadge, { backgroundColor: roleColor + '20', borderColor: roleColor + '40' }]}>
                <Shield size={11} color={roleColor} />
                <Text style={[styles.roleText, { color: roleColor }]}>{roleLabel}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Hesap */}
        <Text style={styles.sectionTitle}>Hesap</Text>
        <View style={styles.group}>
          <SettingsItem icon={<User size={18} color="#60A5FA" />} label="E-posta" value={userName} />
          <View style={styles.divider} />
          <SettingsItem icon={<Lock size={18} color="#A78BFA" />} label="Şifre Değiştir" onPress={() => setShowPasswordModal(true)} arrow />
        </View>

        {/* Uygulama */}
        <Text style={styles.sectionTitle}>Uygulama</Text>
        <View style={styles.group}>
          <View style={styles.settingsRow}>
            <View style={styles.settingsLeft}>
              <View style={[styles.settingsIcon, { backgroundColor: 'rgba(251,191,36,0.15)' }]}>
                <Bell size={18} color="#FBBF24" />
              </View>
              <Text style={styles.settingsLabel}>Bildirimler</Text>
            </View>
            <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: '#1E293B', true: '#2563EB' }} thumbColor="white" />
          </View>
        </View>



        {/* Hakkında */}
        <Text style={styles.sectionTitle}>Hakkında</Text>
        <View style={styles.group}>
          <SettingsItem icon={<Shield size={18} color="#64748B" />} label="Uygulama Versiyonu" value="0.1.0" />
          <View style={styles.divider} />
          <SettingsItem icon={<Globe size={18} color="#64748B" />} label="Gizlilik Politikası" arrow />
        </View>

        {/* Çıkış */}
        <TouchableOpacity style={styles.signOutBtn} onPress={handleSignOut} activeOpacity={0.8}>
          <LogOut size={18} color="#EF4444" />
          <Text style={styles.signOutText}>Çıkış Yap</Text>
        </TouchableOpacity>

      </ScrollView>

      {/* API Key Modal */}
      <Modal visible={showApiModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Roboflow API Key</Text>
            <Text style={styles.modalSub}>Roboflow hesabından API anahtarınızı girin</Text>
            <TextInput style={styles.modalInput} placeholder="rk_xxxxxxxxxxxxxxxx" placeholderTextColor="#475569"
              value={apiKey} onChangeText={setApiKey} autoCapitalize="none" />
            <TouchableOpacity style={styles.modalBtn} onPress={() => setShowApiModal(false)}>
              <LinearGradient colors={['#2563EB', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[StyleSheet.absoluteFill, { borderRadius: 14 }]} />
              <Text style={styles.modalBtnText}>Kaydet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setShowApiModal(false)}>
              <Text style={styles.modalCancelText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Şifre Modal */}
      <Modal visible={showPasswordModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Şifre Değiştir</Text>
            <TextInput style={styles.modalInput} placeholder="Yeni şifre (min. 6 karakter)" placeholderTextColor="#475569"
              value={newPassword} onChangeText={setNewPassword} secureTextEntry />
            <TouchableOpacity style={styles.modalBtn} onPress={handlePasswordChange}>
              <LinearGradient colors={['#2563EB', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={[StyleSheet.absoluteFill, { borderRadius: 14 }]} />
              <Text style={styles.modalBtnText}>Güncelle</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalCancel} onPress={() => setShowPasswordModal(false)}>
              <Text style={styles.modalCancelText}>İptal</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function SettingsItem({ icon, label, value, onPress, arrow }: { icon: React.ReactNode; label: string; value?: string; onPress?: () => void; arrow?: boolean }) {
  return (
    <TouchableOpacity style={styles.settingsRow} onPress={onPress} activeOpacity={onPress ? 0.7 : 1}>
      <View style={styles.settingsLeft}>
        <View style={styles.settingsIcon}>{icon}</View>
        <Text style={styles.settingsLabel}>{label}</Text>
      </View>
      <View style={styles.settingsRight}>
        {value ? <Text style={styles.settingsValue}>{value}</Text> : null}
        {arrow ? <ChevronRight size={16} color="#475569" /> : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  content: { padding: 16, paddingBottom: 32 },
  profileCard: { borderRadius: 24, padding: 20, marginBottom: 24, overflow: 'hidden', borderWidth: 1, borderColor: '#1E3A8A' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  avatarText: { fontSize: 22, fontWeight: '900', color: 'white' },
  profileInfo: { flex: 1, gap: 6 },
  profileName: { fontSize: 18, fontWeight: '700', color: 'white' },
  roleBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, borderWidth: 1, alignSelf: 'flex-start' },
  roleText: { fontSize: 12, fontWeight: '600' },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: '#475569', marginBottom: 8, marginLeft: 4, letterSpacing: 0.5, textTransform: 'uppercase' },
  group: { backgroundColor: '#0F172A', borderRadius: 20, marginBottom: 20, borderWidth: 1, borderColor: '#1E293B', overflow: 'hidden' },
  divider: { height: 1, backgroundColor: '#1E293B', marginHorizontal: 16 },
  settingsRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  settingsLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  settingsIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(96,165,250,0.1)' },
  settingsLabel: { fontSize: 15, color: 'white', fontWeight: '500' },
  settingsRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingsValue: { fontSize: 13, color: '#64748B' },
  langRow: { flexDirection: 'row', gap: 6 },
  langBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 10, borderWidth: 1, borderColor: '#1E293B', backgroundColor: '#1E293B' },
  langBtnActive: { borderColor: '#2563EB', backgroundColor: 'rgba(37,99,235,0.2)' },
  langBtnText: { fontSize: 13, fontWeight: '700', color: '#475569' },
  langBtnTextActive: { color: '#60A5FA' },
  signOutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, backgroundColor: 'rgba(239,68,68,0.1)', borderRadius: 16, height: 52, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)', marginTop: 4 },
  signOutText: { color: '#EF4444', fontSize: 15, fontWeight: '700' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: '#0F172A', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: '#1E293B', gap: 14 },
  modalHandle: { width: 40, height: 4, backgroundColor: '#334155', borderRadius: 2, alignSelf: 'center' },
  modalTitle: { fontSize: 20, fontWeight: '800', color: 'white' },
  modalSub: { fontSize: 13, color: '#64748B', marginTop: -6 },
  modalInput: { backgroundColor: '#1E293B', borderRadius: 14, padding: 16, color: 'white', fontSize: 15, borderWidth: 1, borderColor: '#334155' },
  modalBtn: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  modalBtnText: { color: 'white', fontSize: 15, fontWeight: '700' },
  modalCancel: { alignItems: 'center', paddingVertical: 8 },
  modalCancelText: { color: '#64748B', fontSize: 14 },
});