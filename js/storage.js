// Gestion du stockage local (Favoris & Historique)
const STORAGE_KEYS = {
  FAVORITES: 'sj_favorites',
  HISTORY: 'sj_history',
  THEME: 'sj_theme',
  FONT_SIZE: 'sj_font_size',
  ONBOARDING_DONE: 'sj_onboarding_done'
};

export const storage = {
  setOnboardingDone: () => localStorage.setItem(STORAGE_KEYS.ONBOARDING_DONE, 'true'),
  isOnboardingDone: () => localStorage.getItem(STORAGE_KEYS.ONBOARDING_DONE) === 'true',
  getFavorites: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.FAVORITES) || '[]'),
  
  toggleFavorite: (dilemmaId) => {
    const favs = storage.getFavorites();
    const index = favs.indexOf(dilemmaId);
    if (index > -1) favs.splice(index, 1);
    else favs.push(dilemmaId);
    localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favs));
    return favs.includes(dilemmaId);
  },

  isFavorite: (dilemmaId) => storage.getFavorites().includes(dilemmaId),

  getHistory: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.HISTORY) || '[]'),

  addToHistory: (dilemmaId) => {
    let history = storage.getHistory();
    history = history.filter(id => id !== dilemmaId);
    history.unshift(dilemmaId);
    if (history.length > 20) history.pop();
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  },

  setTheme: (theme) => localStorage.setItem(STORAGE_KEYS.THEME, theme),
  getTheme: () => localStorage.getItem(STORAGE_KEYS.THEME) || 'light',

  setFontSize: (size) => localStorage.setItem(STORAGE_KEYS.FONT_SIZE, size),
  getFontSize: () => localStorage.getItem(STORAGE_KEYS.FONT_SIZE) || '16',

  clearAll: () => {
    localStorage.removeItem(STORAGE_KEYS.FAVORITES);
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  }
};