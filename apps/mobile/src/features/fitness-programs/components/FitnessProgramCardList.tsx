import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Typography } from '../../../components';
import { colors, textStyles } from '../../../theme';
import FitnessProgramCard, {
  type FitnessProgramCardProps,
} from './FitnessProgramCard';

export interface FitnessProgramCardListProps {
  title: string;
  fitnessPrograms: FitnessProgramCardProps[];
}

export default function FitnessProgramCardList({
  title,
  fitnessPrograms,
}: FitnessProgramCardListProps) {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Typography text={title} textStyles={textStyles.sectionTitle} />
        <Link href="/fitness-programs" asChild>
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
        {fitnessPrograms.map((fitnessProgram) => (
          <View key={fitnessProgram.id} style={styles.card}>
            <FitnessProgramCard {...fitnessProgram} />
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
