import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface GamificationHeaderProps {
  totalPoints: number;
  level: number;
  currentStreak: number;
  coins: number;
  onPress?: () => void;
}

export default function GamificationHeader({ 
  totalPoints, 
  level, 
  currentStreak, 
  coins,
  onPress 
}: GamificationHeaderProps) {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Points */}
      <View style={styles.statItem}>
        <View style={[styles.iconContainer, { backgroundColor: '#fef3c7' }]}>
          <Ionicons name="star" size={18} color="#f59e0b" />
        </View>
        <View>
          <Text style={styles.statValue}>{totalPoints}</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
      </View>

      {/* Level */}
      <View style={styles.statItem}>
        <View style={[styles.iconContainer, { backgroundColor: '#dbeafe' }]}>
          <Ionicons name="trophy" size={18} color="#1392ec" />
        </View>
        <View>
          <Text style={styles.statValue}>Lv {level}</Text>
          <Text style={styles.statLabel}>Level</Text>
        </View>
      </View>

      {/* Streak */}
      <View style={styles.statItem}>
        <View style={[styles.iconContainer, { backgroundColor: '#fee2e2' }]}>
          <Ionicons name="flame" size={18} color="#ef4444" />
        </View>
        <View>
          <Text style={styles.statValue}>{currentStreak}</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
      </View>

      {/* Coins */}
      <View style={styles.statItem}>
        <View style={[styles.iconContainer, { backgroundColor: '#fef3c7' }]}>
          <Ionicons name="diamond" size={18} color="#f59e0b" />
        </View>
        <View>
          <Text style={styles.statValue}>{coins}</Text>
          <Text style={styles.statLabel}>Coins</Text>
        </View>
      </View>

      {/* Arrow */}
      <Ionicons name="chevron-forward" size={20} color="#94a3b8" style={styles.arrow} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#e2e8f0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 8,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: 0.2,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  arrow: {
    marginLeft: 8,
  },
});
