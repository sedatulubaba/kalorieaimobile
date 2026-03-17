import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../utils/theme';
import {
  DailyData,
  Goals,
  Food,
  todayKey,
  formatDateFull,
  getTabDates,
  loadData,
  saveData,
  loadGoals,
  saveGoals as storeSaveGoals,
} from '../utils/storage';
import { analyzeFoodWithAI } from '../utils/api';
import { SummaryCard } from '../components/SummaryCard';
import { ProgressBar } from '../components/ProgressBar';
import { DateTabs } from '../components/DateTabs';
import { FoodList } from '../components/FoodList';
import { FoodInput } from '../components/FoodInput';
import { SettingsModal } from '../components/SettingsModal';
import { HistoryModal } from '../components/HistoryModal';

export const HomeScreen: React.FC = () => {
  const [allData, setAllData] = useState<DailyData>({});
  const [currentDate, setCurrentDate] = useState(todayKey());
  const [goals, setGoals] = useState<Goals>({ kcal: 2533, protein: 127 });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [settingsVisible, setSettingsVisible] = useState(false);
  const [historyVisible, setHistoryVisible] = useState(false);

  // Load initial data
  useEffect(() => {
    const init = async () => {
      const data = await loadData();
      const loadedGoals = await loadGoals();
      setAllData(data);
      setGoals(loadedGoals);
    };
    init();
  }, []);

  const currentFoods = allData[currentDate] || [];

  const kcal = currentFoods.reduce((sum, f) => sum + f.kcal, 0);
  const protein = currentFoods.reduce((sum, f) => sum + f.protein, 0);
  const remaining = goals.kcal - kcal;

  const removeFood = useCallback((index: number) => {
    const foods = [...currentFoods];
    foods.splice(index, 1);
    const updatedData = { ...allData, [currentDate]: foods };
    setAllData(updatedData);
    saveData(updatedData);
  }, [allData, currentDate, currentFoods]);

  const handleAddFood = useCallback(async (query: string) => {
    setError(undefined);
    setIsLoading(true);
    try {
      const food = await analyzeFoodWithAI(query);
      if (!food) {
        setError('Bu bir yiyecek veya içecek değil. Lütfen geçerli bir yemek girin.');
        return;
      }

      const foods = [...currentFoods, food];
      const updatedData = { ...allData, [currentDate]: foods };
      setAllData(updatedData);
      saveData(updatedData);
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Bilinmeyen hata';
      setError(`Hata: ${message}`);
    } finally {
      setIsLoading(false);
    }
  }, [allData, currentDate, currentFoods]);

  const handleSaveGoals = useCallback(async (newGoals: Goals) => {
    setGoals(newGoals);
    await storeSaveGoals(newGoals);
    setSettingsVisible(false);
  }, []);

  const dates = getTabDates();

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />
      <SafeAreaView style={styles.safe}>
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.logo}>
                KALORI<Text style={styles.logoDot}>.</Text>AI
              </Text>
              <Text style={styles.subtitle}>Yapay zeka destekli beslenme takibi</Text>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => setSettingsVisible(true)}
              >
                <Ionicons name="settings" size={18} color={colors.muted} />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.iconBtn}
                onPress={() => setHistoryVisible(true)}
              >
                <Ionicons name="calendar" size={18} color={colors.muted} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Date Tabs */}
          <DateTabs
            currentDate={currentDate}
            onDateChange={setCurrentDate}
            dates={dates}
          />

          {/* Summary Cards */}
          <View style={styles.summary}>
            <SummaryCard label="Kalori" value={kcal} color={colors.accent} sub="kcal alındı" />
            <SummaryCard label="Protein" value={`${protein} gr`} color={colors.accent2} sub="alındı" />
            <SummaryCard
              label="Kalan"
              value={remaining}
              color={remaining < 0 ? colors.danger : remaining < 300 ? colors.warning : colors.accent}
              sub="kcal hedef"
            />
          </View>

          {/* Progress Bars */}
          <View style={styles.progressSection}>
            <ProgressBar
              label="Kalori"
              current={kcal}
              target={goals.kcal}
              fillColor={colors.accent}
            />
            <ProgressBar
              label={`Protein (hedef: ${goals.protein} gr)`}
              current={protein}
              target={goals.protein}
              fillColor={colors.accent2}
            />
          </View>

          {/* Food Input */}
          <FoodInput
            onAddFood={handleAddFood}
            isLoading={isLoading}
            error={error}
          />

          {/* Food List */}
          <FoodList foods={currentFoods} onRemove={removeFood} />
        </ScrollView>
      </SafeAreaView>

      <SettingsModal
        visible={settingsVisible}
        onClose={() => setSettingsVisible(false)}
        onSave={handleSaveGoals}
        initialGoals={goals}
      />

      <HistoryModal
        visible={historyVisible}
        onClose={() => setHistoryVisible(false)}
        allData={allData}
      />
    </>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  container: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xxl,
  },
  logo: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: -0.5,
  },
  logoDot: {
    color: colors.accent,
  },
  subtitle: {
    fontSize: 12,
    color: colors.muted,
    marginTop: 4,
    letterSpacing: 0.05,
    fontWeight: '500',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iconBtn: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    width: 42,
    height: 42,
    justifyContent: 'center',
    alignItems: 'center',
  },
  summary: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  progressSection: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
});
