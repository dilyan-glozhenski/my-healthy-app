import { Screen, Typography } from '../../src/components';
import { textStyles } from '../../src/theme';

export default function FitnessProgramsScreen() {
  return (
    <Screen>
      <Typography
        text="Fitness programs"
        textStyles={textStyles.sectionTitle}
      />
    </Screen>
  );
}
