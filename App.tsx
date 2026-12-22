import {StyleSheet, Text, View} from 'react-native';

export default function App() {
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="header" testID="heading" style={styles.title}>
        Hello World
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  title: {fontSize: 30, color: 'black'},
});
