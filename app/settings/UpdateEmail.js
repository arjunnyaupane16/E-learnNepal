
// app/settings/UpdateEmail.js
import { View, TextInput, Button, Text } from 'react-native';
import React, { useState } from 'react';

export default function UpdateEmail() {
  const [email, setEmail] = useState('');
  return (
    <View className="flex-1 p-4">
      <Text className="text-lg font-semibold mb-2">New Email</Text>
      <TextInput keyboardType="email-address" className="border rounded px-4 py-2 mb-4" value={email} onChangeText={setEmail} />
      <Button title="Update Email" onPress={() => alert('Email updated')} />
    </View>
  );
}
