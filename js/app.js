import { dilemmas } from './data.js';
import { storage } from './storage.js';
import { searchDilemmas, getUrgentDilemmas } from './search.js';
import { shareDilemma } from './share.js';
import { ui } from './ui.js';

const app = {
  init: () => {
    // PWA Manifest (Data URI)
    const manifest = {
      "name": "Sentinelle Jeunesse RDC",
      "short_name": "Sentinelle",
      "start_url": "/",
      "display": "fullscreen",
      "background_color": "#ffffff",
      "theme_color": "#2c3e50",
      "icons": [{ "src": "icon-192.png", "sizes": "192x192", "type": "image/png" }]
    };
    const stringManifest = JSON.stringify(manifest);
    const blob = new Blob([stringManifest], {type: 'application/json'});
    const manifestURL = URL.createObjectURL(blob);
    const link = document.createElement('link');
    link.rel = 'manifest';
    link.href = manifestURL;
    document.head.appendChild(link);

    // Service Worker (Blob)
    if ('serviceWorker' in navigator) {
      const swCode = `
        const CACHE_NAME = 'sentinelle-v1';
        self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE_NAME)));
        self.addEventListener('fetch', (e) => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
      `;
      const swBlob = new Blob([swCode], {type: 'application/javascript'});
      const swUrl = URL.createObjectURL(swBlob);
      navigator.serviceWorker.register(swUrl).catch(console.error);
    }

    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
    });

    // Onboarding check - assure que 'home' est toujours visible si onboarding fait, et charge les éléments dynamiques
    if (!storage.isOnboardingDone()) {
      ui.showPage('onboarding');
    } else {
      ui.showPage('home');
      app.renderHomeContent();
    }

    // Theme & Font
    const theme = storage.getTheme();
    ui.updateTheme(theme === 'dark');
    document.getElementById('toggle-theme').checked = (theme === 'dark');
    
    const fontSize = storage.getFontSize();
    ui.updateFontSize(fontSize);
    document.getElementById('range-font-size').value = fontSize;

    // Navigation explicite
    document.getElementById('nav-home').addEventListener('click', () => ui.showPage('home'));
    document.getElementById('nav-search').addEventListener('click', () => ui.showPage('search'));
    document.getElementById('nav-categories').addEventListener('click', () => ui.showPage('categories'));
    document.getElementById('nav-favorites').addEventListener('click', () => {
      ui.showPage('favorites');
      app.refreshFavorites();
    });
    document.getElementById('nav-settings').addEventListener('click', () => ui.showPage('settings'));

    // Bouton Dilemme du jour
    const btnDilemmaDay = document.getElementById('btn-view-dilemma-day');
    if (btnDilemmaDay) {
      btnDilemmaDay.addEventListener('click', () => {
        const random = dilemmas[Math.floor(Math.random() * dilemmas.length)];
        app.openDilemma(random);
      });
    }

    // PWA Install
    document.getElementById('btn-install-pwa').addEventListener('click', () => {
      console.log('Installation PWA demandée');
    });

    // Back button
    document.getElementById('btn-back-detail').addEventListener('click', () => ui.showPage('home'));

    // Tabs Favorites/History
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const tab = e.target.dataset.tab;
        document.getElementById('list-favorites').classList.toggle('hidden', tab !== 'favorites');
        document.getElementById('list-history').classList.toggle('hidden', tab !== 'history');
        document.getElementById('favorites-empty').classList.toggle('hidden', tab !== 'favorites' || storage.getFavorites().length > 0);
        document.getElementById('history-empty').classList.toggle('hidden', tab !== 'history' || storage.getHistory().length > 0);
      });
    });

    // Search
    const searchInput = document.getElementById('input-search');
    searchInput.addEventListener('input', (e) => {
      const results = searchDilemmas(e.target.value);
      ui.renderDilemmaList('list-search-results', results, app.openDilemma);
    });

    document.getElementById('btn-clear-search').addEventListener('click', () => {
      searchInput.value = '';
      ui.renderDilemmaList('list-search-results', [], app.openDilemma);
    });

    // Urgence
    document.getElementById('btn-urgence').addEventListener('click', () => {
      const urgent = getUrgentDilemmas();
      ui.showPage('search');
      ui.renderDilemmaList('list-search-results', urgent, app.openDilemma);
    });

    // Detail Actions
    document.getElementById('btn-copy-answer').addEventListener('click', () => {
      const id = parseInt(document.getElementById('detail-category').dataset.id);
      shareDilemma(dilemmas.find(d => d.id === id));
    });

    document.getElementById('btn-share-native').addEventListener('click', () => {
      const id = parseInt(document.getElementById('detail-category').dataset.id);
      shareDilemma(dilemmas.find(d => d.id === id));
    });

    document.getElementById('btn-toggle-favorite').addEventListener('click', (e) => {
      const id = parseInt(document.getElementById('detail-category').dataset.id);
      const isFav = storage.toggleFavorite(id);
      e.target.textContent = isFav ? '★ Favori' : '☆ Favori';
    });

    // Verse Modal
    document.getElementById('btn-close-modal').addEventListener('click', () => ui.toggleModal('modal-verse', false));
    document.getElementById('detail-answer-text').addEventListener('click', (e) => {
      if (e.target.classList.contains('verse-ref')) ui.toggleModal('modal-verse', true);
    });

    // Settings
    document.getElementById('toggle-theme').addEventListener('change', (e) => {
      const isDark = e.target.checked;
      ui.updateTheme(isDark);
      storage.setTheme(isDark ? 'dark' : 'light');
    });

    document.getElementById('range-font-size').addEventListener('input', (e) => {
      const size = e.target.value;
      ui.updateFontSize(size);
      storage.setFontSize(size);
    });

    document.getElementById('btn-reset-data').addEventListener('click', () => {
      if (confirm('Réinitialiser toutes les données ?')) {
        storage.clearAll();
        location.reload();
      }
    });

    // Rafraîchissement des listes
    app.refreshFavorites = () => {
      const favs = storage.getFavorites().map(id => dilemmas.find(d => d.id === id));
      ui.renderDilemmaList('list-favorites', favs, app.openDilemma);
      
      const history = storage.getHistory().map(id => dilemmas.find(d => d.id === id));
      ui.renderDilemmaList('list-history', history, app.openDilemma);
    };

    // Onboarding
    document.getElementById('onboarding-next').addEventListener('click', () => {
      // Simple slide logic
      const activeSlide = document.querySelector('.slide.active');
      const nextSlide = activeSlide.nextElementSibling;
      if (nextSlide) {
        activeSlide.classList.remove('active');
        nextSlide.classList.add('active');
        if (!nextSlide.nextElementSibling) {
          document.getElementById('onboarding-next').classList.add('hidden');
          document.getElementById('onboarding-start').classList.remove('hidden');
        }
      }
    });

    document.getElementById('onboarding-start').addEventListener('click', () => {
      storage.setOnboardingDone();
      ui.showPage('home');
      app.renderHomeContent();
    });

    // PWA Install Button
    document.getElementById('btn-install-pwa').addEventListener('click', async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') deferredPrompt = null;
      }
    });

    // Initialisation des listes
    app.refreshFavorites();
  },

  openDilemma: (dilemma) => {
    ui.updateDetailView(dilemma);
    document.getElementById('detail-category').dataset.id = dilemma.id;
    const isFav = storage.isFavorite(dilemma.id);
    document.getElementById('btn-toggle-favorite').textContent = isFav ? '★ Favori' : '☆ Favori';
    storage.addToHistory(dilemma.id);
    ui.showPage('detail');
  }
};

app.init();