import { Screen, Typography } from '../../src/components';
import { textStyles } from '../../src/theme';

export default function MealPlansScreen() {
  return (
    <Screen>
      <Typography text="Meal plans" textStyles={textStyles.sectionTitle} />
    </Screen>
  );
}
