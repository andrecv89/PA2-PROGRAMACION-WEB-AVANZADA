import { useState, useEffect } from 'react';

/**
 * Hook para aplicar debounce a un valor.
 * Útil para no filtrar en cada keystroke sino luego de que el usuario deja de escribir.
 * @param {*} value - Valor a "debouncear"
 * @param {number} delay - Tiempo de espera en ms
 */
const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
