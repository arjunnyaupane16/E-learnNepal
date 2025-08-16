import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f6f7fb', paddingHorizontal: 16 },
  header: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333'
  },
  profileBox: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
  },
  profileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222'
  },
  profileEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 4
  },
  section: {
    marginBottom: 28
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#444'
  },
  item: {
    backgroundColor: '#fff',
    padding: 14,
    marginBottom: 10,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 1,
  },
  textWrap: {
    flex: 1,
    marginLeft: 12
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333'
  },
  subLabel: {
    fontSize: 12,
    color: '#777',
    marginTop: 2
  },
  logoutBtn: {
    backgroundColor: '#ec407a',
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8
  },
  logoutText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 8
  }
});

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const SettingsItem = ({ icon, label, subLabel, onPress }) => (
  <TouchableOpacity style={styles.item} onPress={onPress}>
    <MaterialIcons name={icon} size={22} color="#333" />
    <View style={styles.textWrap}>
      <Text style={styles.label}>{label}</Text>
      {subLabel && <Text style={styles.subLabel}>{subLabel}</Text>}
    </View>
    <Ionicons name="chevron-forward" size={20} color="#aaa" />
  </TouchableOpacity>
);

export default function SettingsScreen() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 80 }}>
      <Text style={styles.header}>Account Settings</Text>
      <View style={styles.profileBox}>
        <Text style={styles.profileName}>Arjun Nyaupane</Text>
        <Text style={styles.profileEmail}>arjunnyaupane135@gmail.com</Text>
      </View>

      <Section title="Security">
        <SettingsItem icon="lock" label="Change Password" subLabel="Update your account security settings" onPress={() => router.push('/settings/UpdatePassword')} />
        <SettingsItem icon="alternate-email" label="Update Email Address" subLabel="Change your email" onPress={() => router.push('/settings/UpdateEmail')} />
      </Section>

      <Section title="Privacy">
        <SettingsItem icon="privacy-tip" label="Privacy Dashboard" onPress={() => router.push('/settings/PrivacySettings')} />
        <SettingsItem icon="share" label="Data Sharing Preferences" />
        <SettingsItem icon="gavel" label="Terms & Conditions" onPress={() => router.push('/settings/TermsConditions')} />
      </Section>

      <Section title="Notifications">
        <SettingsItem icon="notifications-active" label="Push Notifications" onPress={() => router.push('/settings/NotificationSettings')} />
        <SettingsItem icon="email" label="Email Notifications" />
        <SettingsItem icon="sms" label="SMS Alerts" />
      </Section>

      <Section title="Language Preferences">
        <SettingsItem icon="translate" label="App Language" subLabel="English (United States)" onPress={() => router.push('/settings/LanguageRegion')} />
        <SettingsItem icon="public" label="Content Region" subLabel="United States" onPress={() => router.push('/settings/LanguageRegion')} />
      </Section>

      <Section title="Help & Support">
        <SettingsItem icon="help-outline" label="FAQs" onPress={() => router.push('/settings/HelpSupport')} />
        <SettingsItem icon="support-agent" label="Contact Support" onPress={() => router.push('/settings/HelpSupport')} />
        <SettingsItem icon="menu-book" label="User Guides" />
      </Section>

      <Section title="About">
        <SettingsItem icon="info" label="Application Version" subLabel="1.2.3" onPress={() => router.push('/settings/AboutApp')} />
        <SettingsItem icon="security" label="Privacy Policy" onPress={() => router.push('/settings/PrivacyPolicy')} />
      </Section>

      <Section title="Account Actions">
        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={18} color="#fff" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
      </Section>
    </ScrollView>
  );
}
