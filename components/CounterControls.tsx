import {Pressable, StyleSheet, Text, View} from 'react-native';

type CounterControlsProps = {
  onDecrement: () => void;
  onIncrement: () => void;
};

export default function CounterControls({onDecrement, onIncrement}: CounterControlsProps) {
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Decrement counter"
        testID="decrement-button"
        onPress={onDecrement}
        style={({pressed}) => [styles.button, styles.secondaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.secondaryText}>-1</Text>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Increment counter"
        testID="increment-button"
        onPress={onIncrement}
        style={({pressed}) => [styles.button, styles.primaryButton, pressed && styles.pressed]}
      >
        <Text style={styles.primaryText}>+1</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    minWidth: 120,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
  },
  secondaryButton: {
    backgroundColor: '#e5e7eb',
  },
  primaryText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  secondaryText: {
    color: '#111827',
    fontSize: 18,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.75,
  },
});
