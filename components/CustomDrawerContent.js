import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { useRouter } from 'expo-router';
import { signOut } from 'firebase/auth';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../app/context/ThemeContext';

const DrawerItemBox = ({ icon, label, desc, onPress, theme }) => (
  <TouchableOpacity onPress={onPress} style={[styles.box, { backgroundColor: theme.background }]}>
    <View style={styles.row}>
      <MaterialIcons name={icon} size={22} color={theme.text} />
      <View style={styles.textWrap}>
        <Text style={[styles.label, { color: theme.text }]}>{label}</Text>
        <Text style={[styles.desc, { color: theme.text }]}>{desc}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.text} />
    </View>
  </TouchableOpacity>
);

export default function CustomDrawerContent(props) {
  const { theme } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await signOut(auth); // Firebase logout
      router.replace('/(auth)/login'); // Redirect to login
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[styles.container, { backgroundColor: theme.background, paddingBottom: 40 }]}
    >
      <Text style={[styles.section, { color: theme.text }]}>General</Text>

      <DrawerItemBox
        icon="home"
        label="Home"
        desc="Navigate to the main dashboard"
        onPress={() => router.push('/')}
        theme={theme}
      />

      <DrawerItemBox
        icon="settings"
        label="Settings"
        desc="Manage application preferences"
        onPress={() => router.push('/settings')}
        theme={theme}
      />

      <DrawerItemBox
        icon="language"
        label="Language"
        desc="Change the application language"
        onPress={() => router.push('/settings/LanguageRegion')}
        theme={theme}
      />

      <DrawerItemBox
        icon="download"
        label="Downloads"
        desc="View your downloaded content"
        onPress={() => router.push('/downloads')}
        theme={theme}
      />

      <DrawerItemBox
        icon="palette"
        label="Theme"
        desc="Switch light/dark mode"
        onPress={() => router.push('/theme')}
        theme={theme}
      />

      <Text style={[styles.section, { color: theme.text }]}>Support & Account</Text>

      <DrawerItemBox
        icon="help-outline"
        label="Help & Support"
        desc="Find answers or contact support"
        onPress={() => router.push('/settings/HelpSupport')}
        theme={theme}
      />

      <DrawerItemBox
        icon="gavel"
        label="Terms & Conditions"
        desc="Read terms and policies"
        onPress={() => router.push('/settings/Terms')}
        theme={theme}
      />

      <DrawerItemBox
        icon="contact-page"
        label="Contact Us"
        desc="Reach out for queries"
        onPress={() => router.push('/settings/Contact')}
        theme={theme}
      />

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={18} color="#fff" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  section: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  box: {
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textWrap: {
    flex: 1,
    marginLeft: 12,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
  desc: {
    fontSize: 12,
    marginTop: 2,
  },
  logoutBtn: {
    backgroundColor: '#ec407a',
    marginTop: 30,
    paddingVertical: 12,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '500',
    marginLeft: 8,
  },
});

