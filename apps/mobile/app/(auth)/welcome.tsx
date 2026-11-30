import { useEffect, useState } from 'react';
import { Link, useRouter } from 'expo-router';
import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

import Screen from '../../src/components/Screen';
import {
  Button,
  PressablePill,
  Teaser,
  Typography,
} from '../../src/components';
import { colors, textStyles } from '../../src/theme';
import NutritionCard from '../../src/components/NutritionCard';
import MealPlanCardList from '../../src/features/meal-plans/components/MealPlanCardList';
import type { MealPlanCardProps } from '../../src/features/meal-plans/components/MealPlanCard';
import FitnessProgramCardList from '../../src/features/fitness-programs/components/FitnessProgramCardList';
import type { FitnessProgramCardProps } from '../../src/features/fitness-programs/components/FitnessProgramCard';
import { API_BASE_URL } from '../../src/config/api';

interface HomeData {
  mealPlans: MealPlanCardProps[];
  diets: Diet[];
  fitnessPrograms: FitnessProgramCardProps[];
}

interface Diet {
  id: string;
  title: string;
}

function isMealPlanCard(value: unknown): value is MealPlanCardProps {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'goal' in value &&
    typeof value.goal === 'string' &&
    'calories' in value &&
    typeof value.calories === 'number' &&
    (!('image' in value) || typeof value.image === 'string')
  );
}

function isDiet(value: unknown): value is Diet {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string'
  );
}

function isFitnessProgramCard(
  value: unknown,
): value is FitnessProgramCardProps {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  return (
    'id' in value &&
    typeof value.id === 'string' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'level' in value &&
    typeof value.level === 'string' &&
    'durationWeeks' in value &&
    typeof value.durationWeeks === 'number' &&
    'daysPerWeek' in value &&
    typeof value.daysPerWeek === 'number' &&
    'sessionMinutes' in value &&
    typeof value.sessionMinutes === 'number' &&
    'equipment' in value &&
    typeof value.equipment === 'string' &&
    (!('image' in value) || typeof value.image === 'string')
  );
}

function isHomeData(value: unknown): value is HomeData {
  return (
    typeof value === 'object' &&
    value !== null &&
    'mealPlans' in value &&
    Array.isArray(value.mealPlans) &&
    value.mealPlans.every(isMealPlanCard) &&
    'diets' in value &&
    Array.isArray(value.diets) &&
    value.diets.every(isDiet) &&
    'fitnessPrograms' in value &&
    Array.isArray(value.fitnessPrograms) &&
    value.fitnessPrograms.every(isFitnessProgramCard)
  );
}

export default function WelcomeScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const [mealPlans, setMealPlans] = useState<MealPlanCardProps[] | null>(null);
  const [diets, setDiets] = useState<Diet[]>([]);
  const [fitnessPrograms, setFitnessPrograms] = useState<
    FitnessProgramCardProps[]
  >([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadHomeData() {
      try {
        const response = await fetch(`${API_BASE_URL}/home`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load home data (${response.status}).`);
        }

        const data: unknown = await response.json();
        if (!isHomeData(data)) {
          throw new Error('The home API returned invalid data.');
        }

        setMealPlans(data.mealPlans);
        setDiets(data.diets);
        setFitnessPrograms(data.fitnessPrograms);
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : 'Failed to load home data.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadHomeData();
    return () => controller.abort();
  }, []);

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text>Welcome</Text>
          <Link href="/(auth)/login" style={{ color: colors.link }}>
            Login
          </Link>
        </View>
        <Typography
          text={t('screens.home.welcomeMessage')}
          textStyles={textStyles.hero}
        />
        <Typography
          text={t('screens.home.welcomeDescription')}
          textStyles={textStyles.sectionTitle}
        />
        <Button value={t('screens.home.getStartedButton')} cta={() => {}} />
        <NutritionCard
          cardTitle="Your day at a glance"
          consumed={1420}
          goal={2000}
          protein={85}
          proteinGoal={120}
          carbs={203}
          carbsGoal={250}
          fats={24}
          fatsGoal={70}
        />
        {isLoading ? (
          <Typography text="Loading home data..." textStyles={textStyles.caption} />
        ) : null}
        {error ? (
          <Typography
            text={error}
            textStyles={{ ...textStyles.caption, color: colors.textSecondary }}
          />
        ) : null}
        {mealPlans ? (
          <MealPlanCardList title="Meal plans" mealPlans={mealPlans} />
        ) : null}
        {diets.length > 0 ? (
          <View style={styles.dietSection}>
            <Typography text="Diets" textStyles={textStyles.sectionTitle} />
            <View style={styles.dietList}>
              {diets.map((diet) => (
                <PressablePill
                  key={diet.id}
                  title={diet.title}
                  onPress={() =>
                    router.push({
                      pathname: '/diets/[id]',
                      params: { id: diet.id },
                    })
                  }
                />
              ))}
            </View>
          </View>
        ) : null}
        {fitnessPrograms.length > 0 ? (
          <FitnessProgramCardList
            title="Fitness programs"
            fitnessPrograms={fitnessPrograms}
          />
        ) : null}
        <Teaser
          title={t('screens.home.teaserTitle')}
          description={t('screens.home.teaserDescription')}
          cta={() => {}}
          buttonText={t('screens.home.teaserButton')}
          colorVariant="primary"
        />
      </ScrollView>
    </Screen>
  );
}

export const styles = StyleSheet.create({
  content: {
    gap: 24,
    paddingHorizontal: 8,
    paddingBottom: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  dietSection: {
    gap: 12,
  },
  dietList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
})