
// app/settings/DeleteAccount.js
import { View, Button, Text, Alert } from 'react-native';
import React from 'react';

export default function DeleteAccount() {
  const confirmDelete = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to delete your account? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: () => alert('Account deleted') },
      ]
    );
  };

  return (
    <View className="flex-1 p-4">
      <Text className="text-lg font-bold mb-4">Delete Account</Text>
      <Button title="Delete My Account" color="red" onPress={confirmDelete} />
    </View>
  );
}
