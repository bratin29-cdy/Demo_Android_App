import {useState} from 'react';
import {StyleSheet, Text, Pressable, View} from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" testID="heading" style={styles.title}>
        Counter App
      </Text>

      <Text testID="count" style={styles.count}>
        {count}
      </Text>

      <View style={styles.buttonRow}>
        <Pressable
          accessibilityRole="button"
          testID="decrement-button"
          onPress={() => setCount(value => value - 1)}
          style={styles.button}>
          <Text style={styles.buttonText}>Decrement</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          testID="reset-button"
          onPress={() => setCount(0)}
          style={styles.button}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          testID="increment-button"
          onPress={() => setCount(value => value + 1)}
          style={styles.button}>
          <Text style={styles.buttonText}>Increment</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    padding: 24,
  },
  title: {fontSize: 30, color: 'black', marginBottom: 20},
  count: {fontSize: 56, color: 'black', marginBottom: 24},
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    backgroundColor: '#1f6feb',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 10,
    minWidth: 120,
    alignItems: 'center',
  },
  buttonText: {color: 'white', fontSize: 16, fontWeight: '600'},
});
