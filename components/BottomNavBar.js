import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import styles from '../styles/BottomNavBarStyles';

export default function BottomNavBar({ active }) {
  const router = useRouter();

  return (
    <View style={styles.navBar}>
      <TouchableOpacity onPress={() => router.push('/')} style={styles.iconContainer}>
        <Ionicons name="home-outline" size={24} color={active === 'home' ? '#007bff' : '#555'} />
        <Text style={styles.label}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/downloads')} style={styles.iconContainer}>
        <Ionicons name="download-outline" size={24} color={active === 'downloads' ? '#007bff' : '#555'} />
        <Text style={styles.label}>Downloads</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/profile')} style={styles.iconContainer}>
        <Ionicons name="person-outline" size={24} color={active === 'profile' ? '#007bff' : '#555'} />
        <Text style={styles.label}>Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/settings')} style={styles.iconContainer}>
        <Ionicons name="settings-outline" size={24} color={active === 'settings' ? '#007bff' : '#555'} />
        <Text style={styles.label}>Settings</Text>
      </TouchableOpacity>
    </View>
  );
}
