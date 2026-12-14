// UI Logic
export const ui = {
  showPage: (pageId) => {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(`page-${pageId}`).classList.add('active');
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.page === pageId);
    });
  },

  renderDilemmaList: (containerId, dilemmas, onClick) => {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    
    // Gestion de l'état vide pour les listes spécifiques
    const emptyEl = document.getElementById(containerId.replace('list-', '') + '-empty');
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', dilemmas.length > 0);
      emptyEl.style.display = dilemmas.length > 0 ? 'none' : 'block';
    }

    dilemmas.forEach(d => {
      const li = document.createElement('li');
      li.className = 'search-result-item';
      li.innerHTML = `<div class="search-result-category">${d.category}</div>
                      <div class="search-result-question">${d.question}</div>
                      <div class="search-result-context">${d.context}</div>`;
      li.onclick = () => onClick(d);
      container.appendChild(li);
    });
  },

  updateDetailView: (dilemma) => {
    // Utilisation des IDs du contrat
    document.getElementById('detail-question').textContent = dilemma.question;
    document.getElementById('detail-context').textContent = dilemma.context;
    document.getElementById('detail-answer').textContent = dilemma.answer;
    document.getElementById('detail-prayer').textContent = dilemma.prayer;
    // Pour le verset, on suppose une structure interne dans la modale
    document.getElementById('modal-verse').querySelector('.verse-ref').textContent = dilemma.verseRef;
    document.getElementById('modal-verse').querySelector('.verse-text').textContent = dilemma.verseText;
  },

  toggleModal: (modalId, show) => {
    const modal = document.getElementById(modalId);
    modal.classList.toggle('hidden', !show);
  },

  updateTheme: (isDark) => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  },

  updateFontSize: (size) => {
    document.documentElement.style.fontSize = `${size}px`;
    document.getElementById('font-size-value').textContent = `${size}px`;
  }
};