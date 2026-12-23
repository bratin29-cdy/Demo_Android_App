import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type CounterStatProps = {
  label: string;
  value: string | number;
};

export default function CounterStat({label, value}: CounterStatProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    gap: 8,
    borderRadius: 18,
    backgroundColor: '#1e293b',
    padding: 16,
  },
  label: {
    color: '#94a3b8',
    fontSize: 13,
    textTransform: 'uppercase',
  },
  value: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '700',
  },
});
