import { Stack } from 'expo-router';
import { View, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FF3D00', // Close to iLovePDF red
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          contentStyle: {
            backgroundColor: '#ffffff',
          },
          title: "PDF Sitesi"
        }}
      >
        <Stack.Screen name="index" options={{ title: 'iLovePDF Clone' }} />
        <Stack.Screen name="merge" options={{ title: 'PDF Birleştir' }} />
        {/* Add more screens here as we go */}
      </Stack>
    </>
  );
}
