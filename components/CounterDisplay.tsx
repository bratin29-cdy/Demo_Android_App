import {StyleSheet, Text, View} from 'react-native';

type CounterDisplayProps = {
  count: number;
};

export default function CounterDisplay({count}: CounterDisplayProps) {
  return (
    <View style={styles.container} accessibilityRole="summary">
      <Text style={styles.label}>Current count</Text>
      <Text testID="count-value" accessibilityRole="text" style={styles.value}>
        {count}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 8,
  },
  value: {
    fontSize: 56,
    fontWeight: '700',
    color: '#111827',
  },
});
