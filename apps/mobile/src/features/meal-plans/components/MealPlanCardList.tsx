import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Typography } from '../../../components';
import { colors, textStyles } from '../../../theme';
import MealPlanCard, { type MealPlanCardProps } from './MealPlanCard';

export interface MealPlanCardListProps {
  title: string;
  mealPlans: MealPlanCardProps[];
}

export default function MealPlanCardList({
  title,
  mealPlans,
}: MealPlanCardListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Typography text={title} textStyles={textStyles.sectionTitle} />
        <Link href="/meal-plans" asChild>
          <Pressable
            accessibilityRole="link"
            style={({ pressed }) => pressed && styles.pressed}>
            <Typography
              text="See all"
              textStyles={{ ...textStyles.caption, color: colors.link }}
            />
          </Pressable>
        </Link>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.cards}>
        {mealPlans.map((mealPlan) => (
          <View key={mealPlan.id} style={styles.card}>
            <MealPlanCard {...mealPlan} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cards: {
    gap: 12,
    paddingRight: 16,
  },
  card: {
    width: 280,
  },
  pressed: {
    opacity: 0.75,
  },
});