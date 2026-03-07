// app/(tabs)/settings.tsx
import { Bell, ChevronRight, Database, Info, LogOut, Shield, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { useLanguage } from '../_hooks/useLanguage';

type SettingItemProps = {
  icon: React.ComponentType<{ size: number; color: string }>;
  title: string;
  value?: string;
  onPress?: () => void;
  isSwitch?: boolean;
  switchValue?: boolean;
  onSwitchChange?: (val: boolean) => void;
};

export default function SettingsScreen() {
  const { t } = useLanguage();
  const [isAiEnabled, setIsAiEnabled] = useState(true);
  const [notifications, setNotifications] = useState(false);

  const SettingItem = ({ icon: Icon, title, value, onPress, isSwitch, switchValue, onSwitchChange }: SettingItemProps) => (
    <TouchableOpacity style={styles.item} onPress={onPress} disabled={isSwitch}>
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
          {value && <Text style={styles.valueText}>{value}</Text>}
          <ChevronRight size={20} color="#475569" />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={30} color="white" />
          </View>
          <View>
            <Text style={styles.userName}>{t.admin}</Text>
            <Text style={styles.userRole}>{t.role}</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>{t.sysConfig}</Text>
        <View style={styles.section}>
          <SettingItem icon={Shield} title={t.aiEngine} isSwitch switchValue={isAiEnabled} onSwitchChange={setIsAiEnabled} />
          <SettingItem icon={Database} title={t.roboflow} value="visionguard-ai" />
        </View>

        <Text style={styles.sectionTitle}>{t.preferences}</Text>
        <View style={styles.section}>
          <SettingItem icon={Bell} title={t.alerts} isSwitch switchValue={notifications} onSwitchChange={setNotifications} />
          <SettingItem icon={Info} title={t.model} value="v8.4.2 (Stable)" />
        </View>

        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color="#EF4444" />
          <Text style={styles.logoutText}>{t.signOut}</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>{t.footer}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  profileCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', padding: 20, borderRadius: 24, marginBottom: 30, borderWidth: 1, borderColor: '#334155' },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#2563EB', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  userName: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  userRole: { fontSize: 14, color: '#94A3B8' },
  sectionTitle: { fontSize: 12, fontWeight: '700', color: '#64748B', marginBottom: 10, marginLeft: 5, textTransform: 'uppercase', letterSpacing: 1 },
  section: { backgroundColor: '#1E293B', borderRadius: 20, marginBottom: 25, overflow: 'hidden', borderWidth: 1, borderColor: '#334155' },
  item: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: '#334155' },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconWrapper: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(96,165,250,0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  itemText: { color: 'white', fontSize: 16, fontWeight: '500' },
  itemRight: { flexDirection: 'row', alignItems: 'center' },
  valueText: { color: '#64748B', marginRight: 8, fontSize: 14 },
  logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 18, borderRadius: 20, backgroundColor: 'rgba(239,68,68,0.1)', gap: 10, marginTop: 10 },
  logoutText: { color: '#EF4444', fontWeight: 'bold', fontSize: 16 },
  footer: { textAlign: 'center', color: '#475569', marginTop: 20, marginBottom: 10, fontSize: 12 },
});