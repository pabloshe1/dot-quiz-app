export const saveProgress = (data) => {
  localStorage.setItem('quizProgress', JSON.stringify(data));
};

export const loadProgress = () => {
  const data = localStorage.getItem('quizProgress');
  return data ? JSON.parse(data) : null;
};

export const clearProgress = () => {
  localStorage.removeItem('quizProgress');
};
