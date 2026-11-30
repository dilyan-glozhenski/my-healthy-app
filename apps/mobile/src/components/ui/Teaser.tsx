import { Pressable, StyleSheet, View } from 'react-native';

import Card from './Card';
import Typography from './Typography';
import { colors, textStyles } from '../../theme';

export interface TeaserProps {
  title: string;
  description: string;
  cta: () => void | Promise<void>;
  buttonText: string;
  colorVariant: 'primary' | 'secondary';
}

export default function Teaser({
  title,
  description,
  cta,
  buttonText,
  colorVariant,
}: TeaserProps) {
  const isPrimary = colorVariant === 'primary';
  const titleColor = isPrimary ? colors.textOnPrimary : colors.textPrimary;
  const descriptionColor = isPrimary
    ? colors.textOnPrimaryDark
    : colors.textSecondary;
  const buttonTextColor = isPrimary
    ? colors.textPrimary
    : colors.textOnPrimary;

  return (
    <Card style={isPrimary ? styles.primaryCard : styles.secondaryCard}>
      <View style={styles.content}>
        <Typography
          text={title}
          textStyles={{ ...textStyles.teaserTitle, color: titleColor }}
        />
        <Typography
          text={description}
          textStyles={{ ...textStyles.teaserDescription, color: descriptionColor }}
        />
        <Pressable
          accessibilityRole="button"
          onPress={cta}
          style={({ pressed }) => [
            styles.button,
            isPrimary ? styles.primaryButton : styles.secondaryButton,
            pressed && styles.pressed,
          ]}>
          <Typography
            text={buttonText}
            textStyles={{ ...textStyles.button, color: buttonTextColor }}
          />
        </Pressable>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 12,
  },
  primaryCard: {
    backgroundColor: colors.primaryDark,
    borderColor: colors.primaryDark,
  },
  secondaryCard: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  button: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flex:1,
    width: '100%',
  },
  primaryButton: {
    backgroundColor: colors.surface,
  },
  secondaryButton: {
    backgroundColor: colors.primaryDark,
  },
  pressed: {
    opacity: 0.75,
  },
});
