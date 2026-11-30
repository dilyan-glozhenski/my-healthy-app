import { useLocalSearchParams } from 'expo-router';

import { Screen, Typography } from '../../src/components';
import { textStyles } from '../../src/theme';

export default function FitnessProgramDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <Typography
        text={`Fitness program ${id}`}
        textStyles={textStyles.sectionTitle}
      />
    </Screen>
  );
}
