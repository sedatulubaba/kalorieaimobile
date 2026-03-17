import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  FlatList,
} from 'react-native';
import { colors, spacing, borderRadius } from '../utils/theme';
import { Food } from '../utils/storage';

interface FoodListProps {
  foods: Food[];
  onRemove: (index: number) => void;
}

export const FoodList: React.FC<FoodListProps> = ({ foods, onRemove }) => {
  if (foods.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.listHeader}>
          <Text style={styles.headerText}>Yemek</Text>
          <Text style={[styles.headerText, styles.rightAlign]}>Kalori</Text>
          <Text style={[styles.headerText, styles.rightAlign]}>Protein</Text>
          <View style={{ width: 32 }} />
        </View>
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🍽</Text>
          <Text style={styles.emptyText}>Henüz yemek eklenmedi</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.listHeader}>
        <Text style={styles.headerText}>Yemek</Text>
        <Text style={[styles.headerText, styles.rightAlign]}>Kalori</Text>
        <Text style={[styles.headerText, styles.rightAlign]}>Protein</Text>
        <View style={{ width: 32 }} />
      </View>
      <FlatList
        data={foods}
        keyExtractor={(_, i) => i.toString()}
        scrollEnabled={false}
        renderItem={({ item, index }) => (
          <View style={styles.foodItem}>
            <Text style={styles.foodName}>{item.name}</Text>
            <Text style={styles.kcal}>{item.kcal} kcal</Text>
            <Text style={styles.protein}>{item.protein} gr</Text>
            <TouchableOpacity
              onPress={() => onRemove(index)}
              style={styles.deleteBtn}
            >
              <Text style={styles.deleteIcon}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius,
    overflow: 'hidden',
  },
  listHeader: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    fontWeight: '600',
    letterSpacing: 0.08,
    flex: 1,
  },
  rightAlign: {
    textAlign: 'right',
    flex: 0,
    width: 70,
  },
  foodItem: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
  },
  foodName: {
    fontSize: 13,
    color: colors.text,
    flex: 1,
    fontWeight: '500',
  },
  kcal: {
    fontSize: 12,
    color: colors.accent,
    width: 70,
    textAlign: 'right',
    fontWeight: '500',
  },
  protein: {
    fontSize: 12,
    color: colors.accent2,
    width: 70,
    textAlign: 'right',
    fontWeight: '500',
  },
  deleteBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.xs,
  },
  deleteIcon: {
    fontSize: 14,
    color: colors.muted,
    fontWeight: '600',
  },
  empty: {
    paddingVertical: 40,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 28,
    marginBottom: spacing.md,
    opacity: 0.4,
  },
  emptyText: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: '500',
  },
});
