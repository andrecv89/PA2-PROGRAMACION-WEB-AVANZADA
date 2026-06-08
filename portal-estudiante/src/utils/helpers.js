/**
 * Calcula el porcentaje de ocupación de un curso.
 */
export const getOccupancyPercent = (enrolled, capacity) =>
  Math.round((enrolled / capacity) * 100);

/**
 * Devuelve un color según el nivel de ocupación.
 */
export const getOccupancyColor = (percent) => {
  if (percent >= 100) return '#ef4444'; // rojo - lleno
  if (percent >= 75) return '#f97316';  // naranja - casi lleno
  return '#22c55e';                      // verde - disponible
};

/**
 * Devuelve un color de badge según el nivel del curso.
 */
export const getLevelColor = (level) => {
  const map = {
    Básico: '#3b82f6',
    Intermedio: '#8b5cf6',
    Avanzado: '#ef4444',
  };
  return map[level] || '#6b7280';
};

/**
 * Calcula total de créditos de una lista de cursos.
 */
export const getTotalCredits = (courses) =>
  courses.reduce((acc, c) => acc + c.credits, 0);
