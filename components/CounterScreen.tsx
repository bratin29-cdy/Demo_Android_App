import {useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {CounterCard} from './CounterCard';

export function CounterScreen() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" testID="heading" style={styles.title}>
        Counter App
      </Text>

      <CounterCard
        count={count}
        onDecrement={() => setCount(previous => previous - 1)}
        onReset={() => setCount(0)}
        onIncrement={() => setCount(previous => previous + 1)}
      />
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
});
