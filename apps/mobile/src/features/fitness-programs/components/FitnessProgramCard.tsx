import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { CARD_BORDER_RADIUS, Card, Typography } from '../../../components';
import { resolveApiAssetUrl } from '../../../config/api';
import { colors, textStyles } from '../../../theme';

export interface FitnessProgramCardProps {
  id: string;
  title: string;
  level: string;
  durationWeeks: number;
  daysPerWeek: number;
  sessionMinutes: number;
  equipment: string;
  image?: string;
}

export default function FitnessProgramCard({
  id,
  title,
  level,
  durationWeeks,
  daysPerWeek,
  sessionMinutes,
  equipment,
  image,
}: FitnessProgramCardProps) {
  return (
    <Link href={{ pathname: '/fitness-programs/[id]', params: { id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`View ${title} fitness program`}
        style={({ pressed }) => pressed && styles.pressed}>
        <Card>
          <View style={styles.content}>
            {image ? (
              <Image
                source={{ uri: resolveApiAssetUrl(image) }}
                style={styles.image}
                resizeMode="cover"
                accessibilityLabel={`${title} fitness program`}
              />
            ) : (
              <View style={[styles.image, styles.placeholder]}>
                <Typography
                  text="No preview available"
                  textStyles={textStyles.caption}
                />
              </View>
            )}
            <Typography text={title} textStyles={textStyles.cardTitle} />
            <Typography
              text={`${level} - ${durationWeeks} weeks`}
              textStyles={textStyles.caption}
            />
            <Typography
              text={`${daysPerWeek} days/week, ${sessionMinutes} min/session`}
              textStyles={textStyles.caption}
            />
            <Typography
              text={`Equipment: ${equipment}`}
              textStyles={textStyles.caption}
            />
          </View>
        </Card>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 8,
  },
  image: {
    borderRadius: CARD_BORDER_RADIUS,
    height: 160,
    width: '100%',
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
