import {StyleSheet, Text, View} from 'react-native';
import {CounterButton} from './CounterButton';

type CounterCardProps = {
  count: number;
  onDecrement: () => void;
  onReset: () => void;
  onIncrement: () => void;
};

export function CounterCard({
  count,
  onDecrement,
  onReset,
  onIncrement,
}: CounterCardProps) {
  return (
    <View style={styles.counterCard}>
      <Text testID="count" style={styles.count}>
        {count}
      </Text>
      <Text style={styles.subtitle}>Tap the buttons to update the count.</Text>

      <View style={styles.actions}>
        <CounterButton label="-1" testID="decrement-button" onPress={onDecrement} />
        <CounterButton label="Reset" testID="reset-button" onPress={onReset} />
        <CounterButton label="+1" testID="increment-button" onPress={onIncrement} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  counterCard: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 20,
    backgroundColor: 'white',
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: {width: 0, height: 6},
    elevation: 4,
    borderWidth: 1,
    borderColor: '#FECACA',
  },
  count: {
    fontSize: 72,
    fontWeight: '800',
    color: '#DC2626',
  },
  subtitle: {
    marginTop: 8,
    marginBottom: 20,
    fontSize: 16,
    color: '#7F1D1D',
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
  },
});
