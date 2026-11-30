import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useKindeAuth } from '@kinde/expo';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Link } from 'expo-router';

import Screen from '../../src/components/Screen';
import Typography from '../../src/components/ui/Typography';
import { colors, textStyles } from '../../src/theme';

type AuthAction = 'login' | 'register';

interface AuthButtonProps {
  action: AuthAction;
  label: string;
  pendingAction: AuthAction | null;
  variant: 'primary' | 'secondary';
  onPress: (action: AuthAction) => void;
}

function AuthButton({
  action,
  label,
  pendingAction,
  variant,
  onPress,
}: AuthButtonProps) {
  const isPending = pendingAction === action;
  const isDisabled = pendingAction !== null;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ busy: isPending, disabled: isDisabled }}
      disabled={isDisabled}
      onPress={() => onPress(action)}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
      ]}>
      {isPending ? (
        <ActivityIndicator
          color={variant === 'primary' ? colors.textOnPrimary : colors.primary}
        />
      ) : (
        <Typography
          text={label}
          textStyles={textStyles.button}
          style={{
            color:
              variant === 'primary' ? colors.textOnPrimary : colors.primary,
          }}
        />
      )}
    </Pressable>
  );
}

export default function LoginScreen() {
  const kinde = useKindeAuth();
  const { t } = useTranslation();
  const [pendingAction, setPendingAction] = useState<AuthAction | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function startAuth(action: AuthAction) {
    if (pendingAction !== null) {
      return;
    }

    setPendingAction(action);
    setError(null);

    try {
      const response =
        action === 'login' ? await kinde.login() : await kinde.register();

      if (!response.success) {
        console.error(`Kinde ${action} failed`, response.errorMessage);
        setError(t('screens.auth.error'));
      }
    } catch (authError) {
      console.error(`Kinde ${action} failed`, authError);
      setError(t('screens.auth.error'));
    } finally {
      setPendingAction(null);
    }
  }

  return (
    <Screen>
      <View style={styles.container}>
        <Link href="/(auth)/welcome" asChild>
          <Pressable accessibilityRole="link" style={styles.backLink}>
            <Typography
              text={t('screens.auth.back')}
              textStyles={textStyles.link}
              style={styles.backLinkText}
            />
          </Pressable>
        </Link>

        <View style={styles.content}>
          <View style={styles.heading}>
            <Typography
              text={t('screens.auth.title')}
              textStyles={textStyles.hero}
            />
            <Typography
              text={t('screens.auth.description')}
              textStyles={textStyles.body}
              style={styles.description}
            />
          </View>

          {error ? (
            <Typography
              text={error}
              textStyles={textStyles.bodySmall}
              style={styles.error}
            />
          ) : null}

          <View style={styles.actions}>
            <AuthButton
              action="login"
              label={t('screens.auth.login')}
              pendingAction={pendingAction}
              variant="primary"
              onPress={(action) => void startAuth(action)}
            />
            <AuthButton
              action="register"
              label={t('screens.auth.register')}
              pendingAction={pendingAction}
              variant="secondary"
              onPress={(action) => void startAuth(action)}
            />
          </View>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backLink: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
  },
  backLinkText: {
    color: colors.link,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 32,
    paddingBottom: 48,
  },
  heading: {
    gap: 12,
  },
  description: {
    color: colors.textSecondary,
  },
  actions: {
    gap: 12,
  },
  button: {
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  primary: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.65,
  },
  error: {
    color: colors.accentWarm,
  },
});
