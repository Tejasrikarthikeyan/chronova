import AsyncStorage from '@react-native-async-storage/async-storage';

const saveState = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // ignore
  }
};

const loadState = async (key: string) => {
  try {
    const v = await AsyncStorage.getItem(key);
    if (!v) return null;
    return JSON.parse(v);
  } catch (e) {
    return null;
  }
};

const StorageService = { saveState, loadState };
export default StorageService;
