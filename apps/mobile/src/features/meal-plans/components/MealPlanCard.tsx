import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { CARD_BORDER_RADIUS, Card, Typography } from '../../../components';
import { resolveApiAssetUrl } from '../../../config/api';
import { colors, textStyles } from '../../../theme';

export interface MealPlanCardProps {
  id: string;
  image?: string;
  title: string;
  goal: string;
  calories: number;
}

export default function MealPlanCard({
  id,
  image,
  title,
  goal,
  calories,
}: MealPlanCardProps) {
  return (
    <Link href={{ pathname: '/meal-plans/[id]', params: { id } }} asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`View ${title} meal plan`}
        style={({ pressed }) => pressed && styles.pressed}>
        <Card>
          <View style={styles.content}>
            {image ? (
              <Image
                source={{ uri: resolveApiAssetUrl(image) }}
                style={styles.image}
                resizeMode="cover"
                accessibilityLabel={`${title} meal plan`}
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
            <Typography text={goal} textStyles={textStyles.caption} />
            <Typography
              text={`${calories} kcal`}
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
  pressed: {
    opacity: 0.75,
  },
  placeholder: {
    alignItems: 'center',
    backgroundColor: colors.surfaceMuted,
    justifyContent: 'center',
  },
});