import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, borderRadius } from '../utils/theme';

interface FoodInputProps {
  onAddFood: (query: string) => Promise<void>;
  isLoading: boolean;
  error?: string;
}

export const FoodInput: React.FC<FoodInputProps> = ({ onAddFood, isLoading, error }) => {
  const [input, setInput] = useState('');

  const handleAdd = async () => {
    if (!input.trim()) return;
    await onAddFood(input.trim());
    setInput('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Yemek ekle</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder='örn: "2 yumurta" veya "1 porsiyon tavuk"'
          placeholderTextColor={colors.muted}
          value={input}
          onChangeText={setInput}
          editable={!isLoading}
          onSubmitEditing={handleAdd}
        />
        <TouchableOpacity
          style={[styles.button, isLoading && styles.buttonDisabled]}
          onPress={handleAdd}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color={colors.bg} size="small" />
          ) : (
            <Text style={styles.buttonText}>Ekle ↗</Text>
          )}
        </TouchableOpacity>
      </View>
      {isLoading && (
        <View style={styles.thinking}>
          <Text style={styles.thinkingText}>AI hesaplıyor</Text>
          <ActivityIndicator color={colors.accent} size="small" />
        </View>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  label: {
    fontSize: 11,
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.08,
    marginBottom: spacing.md,
    fontWeight: '600',
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    color: colors.text,
    fontSize: 13,
    fontFamily: 'monospace',
  },
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 10,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.bg,
    fontSize: 13,
    fontWeight: '700',
  },
  thinking: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  thinkingText: {
    fontSize: 11,
    color: colors.accent,
    fontWeight: '500',
  },
  error: {
    fontSize: 11,
    color: colors.danger,
    marginTop: spacing.md,
  },
});
