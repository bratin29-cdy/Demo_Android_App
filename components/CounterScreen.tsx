import React from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import CounterButton from './CounterButton';
import CounterStat from './CounterStat';
import HistoryList from './HistoryList';

type CounterScreenProps = {
  count: number;
  step: number;
  history: number[];
  onIncrement: () => void;
  onDecrement: () => void;
  onReset: () => void;
  onStepUp: () => void;
  onStepDown: () => void;
};

export default function CounterScreen({
  count,
  step,
  history,
  onIncrement,
  onDecrement,
  onReset,
  onStepUp,
  onStepDown,
}: CounterScreenProps) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text accessibilityRole="header" testID="heading" style={styles.title}>
          Counter Studio
        </Text>
        <Text style={styles.subtitle}>A modular React Native counter app</Text>
      </View>

      <View style={styles.counterPanel}>
        <Text style={styles.counterLabel}>Current Count</Text>
        <Text testID="count-value" style={styles.countValue}>
          {count}
        </Text>
        <Text style={styles.helperText}>Tap actions below to change the counter.</Text>
      </View>

      <View style={styles.statsRow}>
        <CounterStat label="Step" value={step} />
        <CounterStat label="History" value={`${history.length} entries`} />
      </View>

      <View style={styles.actionsRow}>
        <CounterButton testID="decrement-button" label="- Decrease" variant="secondary" onPress={onDecrement} />
        <CounterButton testID="increment-button" label="+ Increase" onPress={onIncrement} />
      </View>

      <View style={styles.actionsRow}>
        <CounterButton testID="step-down-button" label="Step -" variant="secondary" onPress={onStepDown} />
        <CounterButton testID="step-up-button" label="Step +" variant="secondary" onPress={onStepUp} />
      </View>

      <CounterButton testID="reset-button" label="Reset Counter" variant="danger" onPress={onReset} />
      <HistoryList values={history} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    gap: 16,
    backgroundColor: '#0f172a',
    padding: 20,
  },
  header: {
    gap: 6,
    marginTop: 8,
  },
  title: {
    color: '#f8fafc',
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: '#cbd5e1',
    fontSize: 15,
  },
  counterPanel: {
    alignItems: 'center',
    borderColor: '#1f2937',
    borderRadius: 24,
    borderWidth: 1,
    backgroundColor: '#111827',
    padding: 20,
  },
  counterLabel: {
    color: '#94a3b8',
    fontSize: 16,
    marginBottom: 8,
  },
  countValue: {
    color: '#38bdf8',
    fontSize: 72,
    fontWeight: '900',
    lineHeight: 80,
  },
  helperText: {
    color: '#cbd5e1',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
});
