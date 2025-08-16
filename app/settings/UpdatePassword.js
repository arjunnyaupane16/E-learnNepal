
// app/settings/UpdatePassword.js
import { View, TextInput, Button, Text } from 'react-native';
import React, { useState } from 'react';

export default function UpdatePassword() {
  const [password, setPassword] = useState('');
  return (
    <View className="flex-1 p-4">
      <Text className="text-lg font-semibold mb-2">New Password</Text>
      <TextInput secureTextEntry className="border rounded px-4 py-2 mb-4" value={password} onChangeText={setPassword} />
      <Button title="Update Password" onPress={() => alert('Password updated')} />
    </View>
  );
}
