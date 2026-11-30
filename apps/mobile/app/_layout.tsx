import { Stack } from 'expo-router';
import { useKindeAuth } from '@kinde/expo';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import '../src/i18n';

import KindeAuthProvider from '../src/providers/KindeAuthProvider';
import { colors } from '../src/theme';

export default function RootLayout() {
  return (
    <KindeAuthProvider>
      <RootNavigator />
    </KindeAuthProvider>
  );
}

function RootNavigator() {
  const { isAuthenticated, isLoading } = useKindeAuth();

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
