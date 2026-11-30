const KEY = 'agrove.selectedFarmId';
export const getSelectedFarmId = () => localStorage.getItem(KEY) || '';
export const setSelectedFarmId = (farmId) => farmId ? localStorage.setItem(KEY, farmId) : localStorage.removeItem(KEY);
