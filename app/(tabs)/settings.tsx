// app/(tabs)/settings.tsx
import { useRouter } from 'expo-router';
import { Bell, Check, ChevronRight, Database, Edit3, Info, Key, LogOut, Shield, User, X } from 'lucide-react-native';
import React, { useState } from 'react';
import { Alert, Modal, ScrollView, StyleSheet, Switch, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useLanguage } from '../_hooks/useLanguage';

type SettingItemProps = {
  icon: React.ComponentType<{ size: number; color: string }>;
  title: string;
  value?: string;
  onPress?: () => void;
  isSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (val: boolean) => void;
  secret?: boolean;
};

export default function SettingsScreen() {
  const { t, lang } = useLanguage();
  const router = useRouter();
  const [isAiEnabled, setIsAiEnabled] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [userName, setUserName] = useState('Hacer Sakiroglu');
  const [userRole, setUserRole] = useState(t.role);
  const [apiKey, setApiKey] = useState('rf_xxxxxxxxxxxxxxxxxxxx');
  const [showApiKey, setShowApiKey] = useState(false);
  const [profileModal, setProfileModal] = useState(false);
  const [editName, setEditName] = useState(userName);
  const [editRole, setEditRole] = useState(userRole);
  const [apiModal, setApiModal] = useState(false);
  const [editApiKey, setEditApiKey] = useState(apiKey);

  const handleSignOut = () => {
    Alert.alert(
      lang === 'tr' ? 'Çıkış Yap' : 'Sign Out',
      lang === 'tr' ? 'Çıkmak istediğinize emin misiniz?' : 'Are you sure you want to sign out?',
      [
        { text: lang === 'tr' ? 'İptal' : 'Cancel', style: 'cancel' },
        {
          text: lang === 'tr' ? 'Çıkış' : 'Sign Out',
          style: 'destructive',
          onPress: () => router.replace('/splash'),
        },
      ]
    );
  };

  const SettingItem = ({ icon: Icon, title, value, onPress, isSwitch, switchValue, onSwitchChange, secret }: SettingItemProps) => (
    <TouchableOpacity style={styles.item} onPress={onPress} disabled={isSwitch && !onPress}>
      <View style={styles.itemLeft}>
        <View style={styles.iconWrapper}>
          <Icon size={20} color="#60A5FA" />
        </View>
        <Text style={styles.itemText}>{title}</Text>
      </View>
      {isSwitch ? (
        <Switch value={switchValue} onValueChange={onSwitchChange} trackColor={{ false: '#334155', true: '#2563EB' }} thumbColor="white" />
      ) : (
        <View style={styles.itemRight}>
          {value && (
            <Text style={styles.valueText} numberOfLines={1}>
              {secret && !showApiKey ? '••••••••••••••••' : value}
            </Text>
          )}
          <ChevronRight size={18} color="#475569" />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        <TouchableOpacity style={styles.profileCard} onPress={() => { setEditName(userName); setEditRole(userRole); setProfileModal(true); }} activeOpacity={0.8}>
          <View style={styles.avatar}><User size={30} color="white" /></View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{userName}</Text>
            <Text style={styles.userRole}>{userRole}</Text>
          </View>
          <View style={styles.editBadge}>
            <Edit3 size={14} color="#60A5FA" />
            <Text style={styles.editText}>{lang === 'tr' ? 'Düzenle' : 'Edit'}</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>{t.sysConfig}</Text>
        <View style={styles.section}>
          <SettingItem icon={Shield} title={t.aiEngine} isSwitch switchValue={isAiEnabled} onSwitchChange={setIsAiEnabled} />
          <SettingItem icon={Database} title={t.roboflow} value="lotify-parking" onPress={() => {}} />
          <SettingItem icon={Key} title="API Key" value={apiKey} secret onPress={() => { setEditApiKey(apiKey); setApiModal(true); }} />
        </View>

        <Text style={styles.sectionTitle}>{t.preferences}</Text>
        <View style={styles.section}>
          <SettingItem icon={Bell} title={t.alerts} isSwitch switchValue={notifications} onSwitchChange={setNotifications} />
          <SettingItem icon={Info} title={t.model} value="YOLOv8 v8.4.2" />
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
          <LogOut size={20} color="#EF4444" />
          <Text style={styles.logoutText}>{t.signOut}</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>{t.footer}</Text>
      </ScrollView>

      {/* Profil Modal */}
      <Modal visible={profileModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{lang === 'tr' ? 'Profili Düzenle' : 'Edit Profile'}</Text>
              <TouchableOpacity onPress={() => setProfileModal(false)}><X size={22} color="#64748B" /></TouchableOpacity>
            </View>
            <Text style={styles.inputLabel}>{lang === 'tr' ? 'Ad Soyad' : 'Full Name'}</Text>
            <TextInput style={styles.modalInput} value={editName} onChangeText={setEditName} placeholderTextColor="#475569" placeholder={lang === 'tr' ? 'Ad Soyad' : 'Full Name'} />
            <Text style={styles.inputLabel}>{lang === 'tr' ? 'Rol / Unvan' : 'Role / Title'}</Text>
            <TextInput style={styles.modalInput} value={editRole} onChangeText={setEditRole} placeholderTextColor="#475569" placeholder={lang === 'tr' ? 'Rol' : 'Role'} />
            <TouchableOpacity style={styles.saveButton} onPress={() => { setUserName(editName); setUserRole(editRole); setProfileModal(false); }}>
              <Check size={18} color="white" />
              <Text style={styles.saveText}>{lang === 'tr' ? 'Kaydet' : 'Save'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* API Key Modal */}
      <Modal visible={apiModal} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Roboflow API Key</Text>
              <TouchableOpacity onPress={() => setApiModal(false)}><X size={22} color="#64748B" /></TouchableOpacity>
            </View>
            <Text style={styles.inputLabel}>API Key</Text>
            <TextInput style={styles.modalInput} value={editApiKey} onChangeText={setEditApiKey} placeholderTextColor="#475569" placeholder="rf_xxxxxxxxxxxxxxxxxxxx" autoCapitalize="none" />
            <TouchableOpacity style={styles.showKeyButton} onPress={() => setShowApiKey(!showApiKey)}>
              <Text style={styles.showKeyText}>{showApiKey ? (lang === 'tr' ? 'Gizle' : 'Hide') : (lang === 'tr' ? 'Göster' : 'Show')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={() => { setApiKey(editApiKey); setApiModal(false); }}>
              <Check size={18} color="white" />
              <Text style={styles.saveText}>{lang === 'tr' ? 'Kaydet' : 'Save'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0F1E' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0F172A', padding: 18, borderRadius: 24, marginBottom: 28, borderWidth: 1, borderColor: '#1E293B' },
  avatar: { width: 58, height: 58, borderRadius: 29, backgroundColor: '#2563EB', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  profileInfo: { flex: 1 },
  userName: { fontSize: 17, fontWeight: 'bold', color: 'white' },
  userRole: { fontSize: 13, color: '#64748B', marginTop: 2 },
  editBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(96,165,250,0.1)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(96,165,250,0.2)' },
  editText: { color: '#60A5FA', fontSize: 12, fontWeight: '600' },
  sectionTitle: { fontSize: 11, fontWeight: '700', color: '#475569', marginBottom: 10, marginLeft: 4, textTransform: 'uppercase', letterSpacing: 1.2 },
  section: { backgroundColor: '#0F172A', borderRadius: 20, marginBottom: 24, overflow: 'hidden', borderWidth: 1, borderColor: '#1E293B' },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#1E293B' },
  itemLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  iconWrapper: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(96,165,250,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  itemText: { color: 'white', fontSize: 15, fontWeight: '500' },
  itemRight: { flexDirection: 'row', alignItems: 'center', maxWidth: 160 },
  valueText: { color: '#64748B', marginRight: 6, fontSize: 13, maxWidth: 130 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 18, borderRadius: 20, backgroundColor: 'rgba(239,68,68,0.1)', gap: 10, marginTop: 4, borderWidth: 1, borderColor: 'rgba(239,68,68,0.2)' },
  logoutText: { color: '#EF4444', fontWeight: 'bold', fontSize: 16 },
  footer: { textAlign: 'center', color: '#334155', marginTop: 20, marginBottom: 10, fontSize: 12 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'flex-end' },
  modalCard: { backgroundColor: '#0F172A', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: '#1E293B' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  modalTitle: { fontSize: 18, fontWeight: '700', color: 'white' },
  inputLabel: { fontSize: 12, color: '#64748B', marginBottom: 8, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  modalInput: { backgroundColor: '#1E293B', borderRadius: 14, paddingHorizontal: 16, paddingVertical: 14, color: 'white', fontSize: 15, marginBottom: 18, borderWidth: 1, borderColor: '#334155' },
  showKeyButton: { alignSelf: 'flex-end', marginBottom: 16, marginTop: -10 },
  showKeyText: { color: '#60A5FA', fontSize: 13, fontWeight: '600' },
  saveButton: { backgroundColor: '#2563EB', borderRadius: 14, height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  saveText: { color: 'white', fontSize: 16, fontWeight: '700' },
});