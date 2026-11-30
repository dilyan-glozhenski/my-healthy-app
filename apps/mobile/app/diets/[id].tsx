import { useLocalSearchParams } from 'expo-router';

import { Screen, Typography } from '../../src/components';
import { textStyles } from '../../src/theme';

export default function DietDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <Typography text={`Diet ${id}`} textStyles={textStyles.sectionTitle} />
    </Screen>
  );
}
