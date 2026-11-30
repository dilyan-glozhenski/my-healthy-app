import { useLocalSearchParams } from 'expo-router';

import { Screen, Typography } from '../../src/components';
import { textStyles } from '../../src/theme';

export default function MealPlanDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <Typography
        text={`Meal plan ${id}`}
        textStyles={textStyles.sectionTitle}
      />
    </Screen>
  );
}
