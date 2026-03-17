import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../utils/theme';
import { Goals } from '../utils/storage';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (goals: Goals) => void;
  initialGoals: Goals;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  visible,
  onClose,
  onSave,
  initialGoals,
}) => {
  const [kcal, setKcal] = useState(initialGoals.kcal.toString());
  const [protein, setProtein] = useState(initialGoals.protein.toString());
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    setKcal(initialGoals.kcal.toString());
    setProtein(initialGoals.protein.toString());
    setSavedMsg('');
  }, [visible, initialGoals]);

  const handleSave = () => {
    const kcalNum = parseInt(kcal);
    const proteinNum = parseInt(protein);

    if (!kcalNum || kcalNum < 500 || kcalNum > 10000) {
      alert('Kalori 500 - 10000 arasında olmalı');
      return;
    }

    if (!proteinNum || proteinNum < 10 || proteinNum > 500) {
      alert('Protein 10 - 500 gr arasında olmalı');
      return;
    }

    onSave({ kcal: kcalNum, protein: proteinNum });
    setSavedMsg('✓ Hedefler kaydedildi');
    setTimeout(() => setSavedMsg(''), 2500);
  };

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
              <Text style={styles.title}>Kişisel Hedefler</Text>
              <TouchableOpacity onPress={onClose}>
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            <View style={styles.body}>
              <Text style={styles.sectionTitle}>Günlük hedeflerini ayarla</Text>

              <View style={styles.grid}>
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>Günlük Kalori (kcal)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="örn: 2000"
                    placeholderTextColor={colors.muted}
                    value={kcal}
                    onChangeText={setKcal}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>Günlük Protein (gr)</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="örn: 150"
                    placeholderTextColor={colors.muted}
                    value={protein}
                    onChangeText={setProtein}
                    keyboardType="numeric"
                  />
                </View>
              </View>

              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>Kaydet</Text>
              </TouchableOpacity>

              {savedMsg && <Text style={styles.successMsg}>{savedMsg}</Text>}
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
  grid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  field: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: 10,
    color: colors.muted,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.06,
    fontWeight: '600',
  },
  input: {
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: spacing.md,
    color: colors.text,
    fontSize: 13,
  },
  saveBtn: {
    backgroundColor: colors.accent,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveBtnText: {
    color: colors.bg,
    fontSize: 13,
    fontWeight: '700',
  },
  successMsg: {
    fontSize: 11,
    color: colors.accent,
    marginTop: spacing.md,
    textAlign: 'center',
    minHeight: 16,
  },
});
