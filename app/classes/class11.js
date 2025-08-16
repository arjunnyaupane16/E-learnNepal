
// Example: Class11.js
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from 'expo-router';
import { useTheme } from '../context/ThemeContext';
import styles from '../../styles/ClassScreenStyles';

export default function Class11() {
  const navigation = useNavigation();
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerText, { color: theme.text }]}>Class 11</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="menu-book" size={32} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Textbooks</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="book" size={32} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Guidebooks</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="article" size={32} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Previous Papers</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="quiz" size={32} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Practice Questions</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.card, { backgroundColor: theme.card }]}>
          <MaterialIcons name="history" size={32} color={theme.text} />
          <Text style={[styles.cardText, { color: theme.text }]}>Recent Activity</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
