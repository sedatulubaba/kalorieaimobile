import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../utils/theme';
import { DailyData, formatDateFull, todayKey } from '../utils/storage';

interface HistoryModalProps {
  visible: boolean;
  onClose: () => void;
  allData: DailyData;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ visible, onClose, allData }) => {
  const today = todayKey();

  // Get all dates with entries, sorted descending
  const dates = Object.keys(allData)
    .filter((date) => allData[date] && allData[date].length > 0)
    .sort()
    .reverse();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>
        <ScrollView
          contentContainerStyle={styles.overlayContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>Geçmiş</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.body}>
              <Text style={styles.sectionTitle}>Tüm Geçmiş</Text>

              {dates.length === 0 ? (
                <Text style={styles.emptyText}>Henüz kayıt yok</Text>
              ) : (
                <FlatList
                  data={dates}
                  scrollEnabled={false}
                  keyExtractor={(date) => date}
                  renderItem={({ item: date }) => {
                    const foods = allData[date];
                    const kcal = foods.reduce((sum, f) => sum + f.kcal, 0);
                    const protein = foods.reduce((sum, f) => sum + f.protein, 0);

                    return (
                      <View style={styles.historyItem}>
                        <View>
                          <Text style={styles.historyDate}>{formatDateFull(date)}</Text>
                          <Text style={styles.historyItemCount}>{foods.length} yemek</Text>
                        </View>
                        <View style={styles.historyStats}>
                          <View>
                            <Text style={[styles.stat, styles.statValue]}>{kcal}</Text>
                            <Text style={[styles.stat, styles.statLabel]}>kcal</Text>
                          </View>
                          <View>
                            <Text style={[styles.stat, styles.statValue, styles.proteinValue]}>{protein}gr</Text>
                            <Text style={[styles.stat, styles.statLabel]}>protein</Text>
                          </View>
                        </View>
                      </View>
                    );
                  }}
                />
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlayContent: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  modal: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius,
    width: '85%',
    maxWidth: 520,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  body: {
    padding: spacing.lg,
  },
  sectionTitle: {
    fontSize: 10,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.1,
    marginBottom: spacing.lg,
    fontWeight: '600',
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.sm,
    backgroundColor: colors.bg,
  },
  historyDate: {
    fontSize: 12,
    color: colors.text,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  historyItemCount: {
    fontSize: 10,
    color: colors.muted,
    marginTop: 2,
  },
  historyStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  stat: {
    fontSize: 11,
    textAlign: 'right',
  },
  statValue: {
    fontWeight: '600',
    color: colors.accent,
  },
  proteinValue: {
    color: colors.accent2,
  },
  statLabel: {
    fontSize: 9,
    color: colors.muted,
    fontWeight: '500',
    marginTop: 2,
  },
  emptyText: {
    fontSize: 12,
    color: colors.muted,
    textAlign: 'center',
    paddingVertical: spacing.xxl,
  },
});
