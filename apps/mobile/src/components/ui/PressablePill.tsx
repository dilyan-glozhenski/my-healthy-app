import { Pressable, StyleSheet } from 'react-native';

import Typography from './Typography';
import { colors, textStyles } from '../../theme';

export interface PressablePillProps {
  title: string;
  onPress: () => void | Promise<void>;
}

export default function PressablePill({
  title,
  onPress,
}: PressablePillProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.pill, pressed && styles.pressed]}>
      <Typography text={title} textStyles={textStyles.button} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 20,
    justifyContent: 'center',
    minHeight: 40,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  pressed: {
    opacity: 0.75,
  },
});