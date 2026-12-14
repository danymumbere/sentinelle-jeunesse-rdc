import { dilemmas } from './data.js';

export const searchDilemmas = (query) => {
  if (!query || query.trim() === '') return [];
  const q = query.toLowerCase();
  return dilemmas.filter(d => 
    d.question.toLowerCase().includes(q) || 
    d.context.toLowerCase().includes(q) || 
    d.category.toLowerCase().includes(q)
  );
};

export const getUrgentDilemmas = () => {
  return dilemmas.filter(d => d.isUrgent);
};