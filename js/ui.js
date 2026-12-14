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
    // Utilisation des IDs du contrat avec les conteneurs du HTML
    const qEl = document.getElementById('detail-question');
    if (qEl) {
      const p = qEl.querySelector('p') || document.createElement('p');
      p.textContent = dilemma.question;
      if (!qEl.querySelector('p')) qEl.appendChild(p);
    }
    const cEl = document.getElementById('detail-context');
    if (cEl) {
      const p = cEl.querySelector('p') || document.createElement('p');
      p.textContent = dilemma.context;
      if (!cEl.querySelector('p')) cEl.appendChild(p);
    }
    const aEl = document.getElementById('detail-answer');
    if (aEl) {
      const div = aEl.querySelector('div') || document.createElement('div');
      div.textContent = dilemma.answer;
      if (!aEl.querySelector('div')) aEl.appendChild(div);
    }
    const prEl = document.getElementById('detail-prayer');
    if (prEl) {
      const p = prEl.querySelector('p') || document.createElement('p');
      p.textContent = dilemma.prayer;
      if (!prEl.querySelector('p')) prEl.appendChild(p);
    }
    
    const modalRef = document.getElementById('modal-verse-ref');
    if (modalRef) modalRef.textContent = dilemma.verseRef;
    const modalText = document.getElementById('modal-verse-text');
    if (modalText) modalText.textContent = dilemma.verseText;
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