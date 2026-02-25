import { Bell, ChevronRight, Database, Globe, Info, LogOut, Shield, User } from 'lucide-react-native';
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

export default function SettingsScreen() {
  const [isAiEnabled, setIsAiEnabled] = useState(true);
  const [notifications, setNotifications] = useState(false);

  // Ayar Satırı Bileşeni
  const SettingItem = ({ icon: Icon, title, value, onPress, isSwitch, switchValue, onSwitchChange }: any) => (
    <TouchableOpacity style={styles.item} onPress={onPress} disabled={isSwitch}>
      <View style={styles.itemLeft}>
        <View style={styles.iconWrapper}>
          <Icon size={20} color="#60A5FA" />
        </View>
        <Text style={styles.itemText}>{title}</Text>
      </View>
      {isSwitch ? (
        <Switch 
          value={switchValue} 
          onValueChange={onSwitchChange}
          trackColor={{ false: '#334155', true: '#2563EB' }}
          thumbColor="white"
        />
      ) : (
        <View style={styles.itemRight}>
          {value && <Text style={styles.valueText}>{value}</Text>}
          <ChevronRight size={20} color="#475569" />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.headerTitle}>Settings</Text>

       {/* Profil Özeti */}
       <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <User size={30} color="white" />
          </View>
          <View>
            <Text style={styles.userName}>System Administrator</Text> 
            <Text style={styles.userRole}>Security & Analysis Level 1</Text>
          </View>
        </View>

        {/* Sistem Ayarları */}
        <Text style={styles.sectionTitle}>System Configuration</Text>
        <View style={styles.section}>
          <SettingItem 
            icon={Shield} 
            title="AI Analysis Engine" 
            isSwitch={true} 
            switchValue={isAiEnabled} 
            onSwitchChange={setIsAiEnabled}
          />
          <SettingItem 
            icon={Database} 
            title="Roboflow Project ID" 
            value="visionguard-ai" 
          />
          <SettingItem 
            icon={Globe} 
            title="System Language" 
            value="English (US)" 
          />
        </View>

        {/* Tercihler */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.section}>
          <SettingItem 
            icon={Bell} 
            title="Detection Alerts" 
            isSwitch={true} 
            switchValue={notifications} 
            onSwitchChange={setNotifications}
          />
          <SettingItem icon={Info} title="Model Version" value="v8.4.2 (Stable)" />
        </View>

        {/* Çıkış Yap */}
        <TouchableOpacity style={styles.logoutButton}>
          <LogOut size={20} color="#EF4444" />
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>Vision Guard AI v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0F172A' },
  scrollContent: { padding: 20 },
  headerTitle: { fontSize: 32, fontWeight: 'bold', color: 'white', marginBottom: 25 },
  profileCard: { 
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1E293B', 
    padding: 20, borderRadius: 24, marginBottom: 30, borderWidth: 1, borderColor: '#334155'
  },
  avatar: { 
    width: 60, height: 60, borderRadius: 30, backgroundColor: '#2563EB', 
    alignItems: 'center', justifyContent: 'center', marginRight: 15 
  },
  userName: { fontSize: 18, fontWeight: 'bold', color: 'white' },
  userRole: { fontSize: 14, color: '#94A3B8' },
  sectionTitle: { fontSize: 14, fontWeight: '600', color: '#64748B', marginBottom: 10, marginLeft: 5, textTransform: 'uppercase' },
  section: { backgroundColor: '#1E293B', borderRadius: 20, marginBottom: 25, overflow: 'hidden', borderWidth: 1, borderColor: '#334155' },
  item: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', 
    padding: 16, borderBottomWidth: 1, borderBottomColor: '#334155' 
  },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconWrapper: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(96, 165, 250, 0.1)', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  itemText: { color: 'white', fontSize: 16, fontWeight: '500' },
  itemRight: { flexDirection: 'row', alignItems: 'center' },
  valueText: { color: '#64748B', marginRight: 8, fontSize: 14 },
  logoutButton: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', 
    padding: 18, borderRadius: 16, backgroundColor: 'rgba(239, 68, 68, 0.1)', gap: 10, marginTop: 10 
  },
  logoutText: { color: '#EF4444', fontWeight: 'bold', fontSize: 16 },
  footer: { textAlign: 'center', color: '#475569', marginTop: 30, fontSize: 12 }
});