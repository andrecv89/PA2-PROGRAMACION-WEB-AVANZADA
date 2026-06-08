import { useCourses } from '../context/CourseContext';
import CourseCard from '../components/CourseCard';
import SearchBar from '../components/SearchBar';
import Loader from '../components/Loader';
import styles from './CourseCatalog.module.css';

const CourseCatalog = () => {
  const { filteredCourses, loading, searchTerm, selectedCategory } = useCourses();

  if (loading) return <Loader message="Cargando catálogo de cursos..." />;

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <h1 className={styles.title}>Catálogo de Cursos</h1>
        <p className={styles.subtitle}>
          Explora la oferta académica y agrega cursos a tu selección.
        </p>
      </div>

      <SearchBar />

      {filteredCourses.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.emptyIcon}>🔎</p>
          <p className={styles.emptyText}>
            No se encontraron cursos{searchTerm ? ` para "${searchTerm}"` : ''}
            {selectedCategory !== 'Todos' ? ` en ${selectedCategory}` : ''}.
          </p>
        </div>
      ) : (
        <>
          <p className={styles.resultCount}>
            {filteredCourses.length} curso{filteredCourses.length !== 1 ? 's' : ''} encontrado{filteredCourses.length !== 1 ? 's' : ''}
          </p>
          <div className={styles.grid}>
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </>
      )}
    </main>
  );
};

export default CourseCatalog;
