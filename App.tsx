import {useState} from 'react';
import {Pressable, StatusBar, StyleSheet, Text, View} from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);
  const actions = [
    {label: 'Increment', id: 'increment', press: () => setCount(n => n + 1)},
    {label: 'Decrement', id: 'decrement', press: () => setCount(n => n - 1)},
    {label: 'Reset', id: 'reset', press: () => setCount(0)},
  ];

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <Text accessibilityRole="header" testID="heading" style={styles.title}>
        Hello World
      </Text>
      <Text
        testID="counter"
        accessibilityLabel={`Count: ${count}`}
        accessibilityLiveRegion="polite"
        style={styles.count}>
        {count}
      </Text>
      {actions.map(({label, id, press}) => (
        <Pressable
          key={id}
          testID={id}
          accessibilityRole="button"
          accessibilityLabel={label}
          onPress={press}
          style={({pressed}) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.label}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7FAFC',
    gap: 12,
  },
  title: {fontSize: 30, fontWeight: '700', color: '#16283E'},
  count: {fontSize: 56, fontWeight: '600', color: '#105D58', marginBottom: 8},
  button: {
    width: 224,
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#105D58',
    borderRadius: 10,
  },
  pressed: {backgroundColor: '#073B38'},
  label: {fontSize: 17, fontWeight: '600', color: 'white'},
});
