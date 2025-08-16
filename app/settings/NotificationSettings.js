
// app/settings/NotificationSettings.js
import { View, Text, Switch } from 'react-native';
import React, { useState } from 'react';

export default function NotificationSettings() {
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(true);
  const [sms, setSms] = useState(false);

  return (
    <View className="flex-1 p-4">
      <Text className="text-xl font-semibold mb-4">Notifications</Text>
      <View className="flex-row justify-between items-center mb-4">
        <Text>Push Notifications</Text>
        <Switch value={push} onValueChange={setPush} />
      </View>
      <View className="flex-row justify-between items-center mb-4">
        <Text>Email Notifications</Text>
        <Switch value={email} onValueChange={setEmail} />
      </View>
      <View className="flex-row justify-between items-center">
        <Text>SMS Alerts</Text>
        <Switch value={sms} onValueChange={setSms} />
      </View>
    </View>
  );
}
