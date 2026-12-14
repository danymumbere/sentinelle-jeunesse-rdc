// Partage des dilemmes
export const shareDilemma = (dilemma) => {
  const text = `*Sentinelle Jeunesse RDC - Dilemme*\n\n*Question:* ${dilemma.question}\n*Contexte:* ${dilemma.context}\n\n*Réponse:* ${dilemma.answer}\n\n*Prière:* ${dilemma.prayer}\n\n*Verset:* ${dilemma.verseRef} - ${dilemma.verseText}`;
  
  if (navigator.share) {
    navigator.share({
      title: 'Dilemme Sentinelle Jeunesse',
      text: text
    }).catch(() => copyToClipboard(text));
  } else {
    copyToClipboard(text);
  }
};

export const copyToClipboard = (text) => {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copié dans le presse-papier !');
    }).catch(() => {
      fallbackCopy(text);
    });
  } else {
    fallbackCopy(text);
  }
};

const fallbackCopy = (text) => {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.style.position = "fixed";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    alert('Copié dans le presse-papier !');
  } catch (err) {
    alert('Impossible de copier automatiquement.');
  }
  document.body.removeChild(textArea);
};