import {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';

function CounterButton({
  label,
  onPress,
  testID,
}: {
  label: string;
  onPress: () => void;
  testID: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      testID={testID}
      onPress={onPress}
      style={({pressed}) => [styles.button, pressed && styles.buttonPressed]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" testID="heading" style={styles.title}>
        Counter App
      </Text>

      <View style={styles.counterCard}>
        <Text testID="count" style={styles.count}>
          {count}
        </Text>
        <Text style={styles.subtitle}>Tap the buttons to update the count.</Text>

        <View style={styles.actions}>
          <CounterButton
            label="-1"
            testID="decrement-button"
            onPress={() => setCount(previous => previous - 1)}
          />
          <CounterButton
            label="Reset"
            testID="reset-button"
            onPress={() => setCount(0)}
          />
          <CounterButton
            label="+1"
            testID="increment-button"
            onPress={() => setCount(previous => previous + 1)}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF1F2',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#9F1239',
    marginBottom: 20,
  },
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
  button: {
    minWidth: 84,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{scale: 0.98}],
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
