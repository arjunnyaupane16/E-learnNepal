import { Text, TouchableOpacity, View } from 'react-native';

export default function Profile() {
  const user = {
    phoneNumber: '+977-9800000000',
    uid: 'mock-uid-12345',
  };

  const handleLogout = () => {
    console.log('User logged out');
    // Add any local logout logic here if needed
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {user ? (
        <>
          <Text>Phone: {user.phoneNumber}</Text>
          <Text>UID: {user.uid}</Text>
          <TouchableOpacity onPress={handleLogout} style={{ backgroundColor: 'red', padding: 10, marginTop: 20 }}>
            <Text style={{ color: 'white' }}>Logout</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text>No user logged in</Text>
      )}
    </View>
  );
}
