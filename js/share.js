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
  navigator.clipboard.writeText(text).then(() => {
    alert('Copié dans le presse-papier !');
  });
};