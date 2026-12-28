import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {useState} from 'react';
import CounterControls from './CounterControls';
import CounterDisplay from './CounterDisplay';

export default function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.screen}>
        <Text accessibilityRole="header" testID="heading" style={styles.title}>
          Counter App
        </Text>
        <Text style={styles.subtitle}>Use the buttons below to change the value.</Text>

        <CounterDisplay count={count} />
        <CounterControls
          onDecrement={() => setCount(current => current - 1)}
          onIncrement={() => setCount(current => current + 1)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#4b5563',
    textAlign: 'center',
    marginBottom: 28,
  },
});
