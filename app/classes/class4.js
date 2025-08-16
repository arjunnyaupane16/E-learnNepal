import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import styles from '../../styles/ClassScreenStyles';

export default function Class4() {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={28} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerText, { color: theme.text }]}>Class 4</Text>
      </View>

      {/* Scrollable content */}
      <ScrollView contentContainerStyle={styles.content}>
        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="menu-book" size={36} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Textbooks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="book-online" size={36} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Guidebooks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="quiz" size={36} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Previous Papers</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="school" size={36} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Practice Questions</Text>
        </TouchableOpacity>

        {/* Recent Activity (empty for now) */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Activity</Text>
        <View style={styles.emptyActivity}>
          <Text style={{ color: theme.text }}>No recent activity yet.</Text>
        </View>
      </ScrollView>
    </View>
  );
}
