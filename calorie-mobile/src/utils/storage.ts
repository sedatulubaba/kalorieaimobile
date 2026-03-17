import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Food {
  name: string;
  kcal: number;
  protein: number;
}

export interface DailyData {
  [date: string]: Food[];
}

export interface Goals {
  kcal: number;
  protein: number;
}

const STORAGE_KEY_DATA = 'kalorai_data';
const STORAGE_KEY_GOALS = 'kalorai_goals';

export const todayKey = () => {
  return new Date().toISOString().split('T')[0];
};

export const formatDateLabel = (key: string): string => {
  const d = new Date(key + 'T12:00:00');
  const days = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  return `${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}`;
};

export const formatDateFull = (key: string): string => {
  const d = new Date(key + 'T12:00:00');
  const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
};

export const getTabDates = (): string[] => {
  const today = new Date();
  const result = [];
  for (let i = 7; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    result.push(d.toISOString().split('T')[0]);
  }
  return result;
};

export const getPrevKey = (key: string, n: number): string => {
  const d = new Date(key + 'T12:00:00');
  d.setDate(d.getDate() - n);
  return d.toISOString().split('T')[0];
};

// Storage operations
export const loadData = async (): Promise<DailyData> => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY_DATA);
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    console.error('Error loading data:', e);
    return {};
  }
};

export const saveData = async (data: DailyData): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(data));
  } catch (e) {
    console.error('Error saving data:', e);
  }
};

export const loadGoals = async (): Promise<Goals> => {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEY_GOALS);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error loading goals:', e);
  }
  return { kcal: 2533, protein: 127 };
};

export const saveGoals = async (goals: Goals): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY_GOALS, JSON.stringify(goals));
  } catch (e) {
    console.error('Error saving goals:', e);
  }
};
