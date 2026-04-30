import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import colors from '../constants/colors';
import { FilterType } from '../types';

interface Filter {
  key: FilterType;
  label: string;
}

const FILTERS: Filter[] = [
  { key: 'recent', label: '🕐 Recentes' },
  { key: 'top',    label: '🔥 Votados'  },
  { key: 'oldest', label: '🕰️ Antigos'  },
];

interface Props {
  active: FilterType;
  onChange: (f: FilterType) => void;
}

export default function FilterTabs({ active, onChange }: Props) {
  return (
    <View style={styles.container}>
      {FILTERS.map((f) => (
        <TouchableOpacity
          key={f.key}
          onPress={() => onChange(f.key)}
          style={[styles.tab, active === f.key && styles.tabActive]}
          activeOpacity={0.7}
        >
          <Text style={[styles.label, active === f.key && styles.labelActive]}>
            {f.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: 4,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 9,
  },
  tabActive: {
    backgroundColor: colors.accent,
  },
  label: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  labelActive: {
    color: '#fff',
    fontWeight: '700',
  },
});
