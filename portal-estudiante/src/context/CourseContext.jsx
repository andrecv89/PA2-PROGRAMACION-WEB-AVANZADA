import { createContext, useContext, useState, useEffect } from 'react';
import { coursesData } from '../data/courses';

// 1. Crear el contexto
const CourseContext = createContext(null);

// 2. Hook personalizado para consumir el contexto
export const useCourses = () => {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error('useCourses debe usarse dentro de <CourseProvider>');
  return ctx;
};

// 3. Provider — envuelve toda la aplicación
export const CourseProvider = ({ children }) => {
  const [courses, setCourses] = useState([]);
  const [preinscriptions, setPreinscriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  // Simula carga inicial de datos (como un fetch a la API)
  useEffect(() => {
    const timer = setTimeout(() => {
      setCourses(coursesData);
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Persistir preinscripciones en localStorage
  useEffect(() => {
    const saved = localStorage.getItem('preinscriptions');
    if (saved) setPreinscriptions(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('preinscriptions', JSON.stringify(preinscriptions));
  }, [preinscriptions]);

  // Agregar curso a preinscripción
  const addPreinscription = (course) => {
    setPreinscriptions((prev) => {
      if (prev.find((c) => c.id === course.id)) return prev;
      return [...prev, course];
    });
  };

  // Quitar curso de preinscripción
  const removePreinscription = (courseId) => {
    setPreinscriptions((prev) => prev.filter((c) => c.id !== courseId));
  };

  // Verificar si un curso ya está preinscrito
  const isPreinscribed = (courseId) =>
    preinscriptions.some((c) => c.id === courseId);

  // Filtrar cursos según búsqueda y categoría
  const filteredCourses = courses.filter((course) => {
    const matchSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.teacher.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory =
      selectedCategory === 'Todos' || course.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  return (
    <CourseContext.Provider
      value={{
        courses,
        filteredCourses,
        preinscriptions,
        loading,
        searchTerm,
        setSearchTerm,
        selectedCategory,
        setSelectedCategory,
        addPreinscription,
        removePreinscription,
        isPreinscribed,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};
