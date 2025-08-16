import { Stack } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import CustomDrawerContent from '../components/CustomDrawerContent';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

export default function Layout() {
  return (
    <ThemeProvider>
       <Stack />
      <LanguageProvider>
        <Drawer
          screenOptions={{ headerShown: false }}
          drawerContent={(props) => <CustomDrawerContent {...props} />}
        />
      </LanguageProvider>
    </ThemeProvider>
  );
}
