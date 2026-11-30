import { KindeAuthProvider as KindeExpoAuthProvider } from '@kinde/expo';
import type { PropsWithChildren } from 'react';
import { useRouter } from "expo-router";


const domain = process.env.EXPO_PUBLIC_KINDE_ISSUER_URL?.trim();
const clientId = process.env.EXPO_PUBLIC_KINDE_CLIENT_ID?.trim();

if (!domain) {
  throw new Error('Missing required environment variable: EXPO_PUBLIC_KINDE_ISSUER_URL');
}

if (!clientId) {
  throw new Error('Missing required environment variable: EXPO_PUBLIC_KINDE_CLIENT_ID');
}

export default function KindeAuthProvider({
  children,
}: PropsWithChildren) {
  const router = useRouter();
  return (
    <KindeExpoAuthProvider config={{ domain, clientId }}>
      {children}
    </KindeExpoAuthProvider>
  );
}
