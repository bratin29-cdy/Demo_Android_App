import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

type HistoryListProps = {
  values: number[];
};

export default function HistoryList({values}: HistoryListProps) {
  return (
    <View style={styles.panel}>
      <Text style={styles.title}>Recent Values</Text>
      {values.map((value, index) => (
        <Text key={`${value}-${index}`} style={styles.item}>
          {index + 1}. {value}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    flex: 1,
    borderRadius: 24,
    backgroundColor: '#111827',
    borderColor: '#1f2937',
    borderWidth: 1,
    padding: 20,
  },
  title: {
    color: '#f8fafc',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  item: {
    color: '#cbd5e1',
    fontSize: 14,
    paddingVertical: 4,
  },
});
