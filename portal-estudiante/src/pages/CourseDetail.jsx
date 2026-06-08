import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { getOccupancyPercent, getOccupancyColor, getLevelColor } from '../utils/helpers';
import Loader from '../components/Loader';
import styles from './CourseDetail.module.css';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, loading, addPreinscription, removePreinscription, isPreinscribed } = useCourses();
  const [course, setCourse] = useState(null);

  // Simula búsqueda del curso por ID (como un fetch a la API)
  useEffect(() => {
    if (!loading) {
      const found = courses.find((c) => c.id === id);
      setCourse(found || null);
    }
  }, [id, courses, loading]);

  if (loading) return <Loader message="Cargando detalle del curso..." />;

  if (!course) {
    return (
      <div className={styles.notFound}>
        <p className={styles.notFoundIcon}>❌</p>
        <h2>Curso no encontrado</h2>
        <button className={styles.backBtn} onClick={() => navigate('/cursos')}>
          Volver al catálogo
        </button>
      </div>
    );
  }

  const occupancy = getOccupancyPercent(course.enrolled, course.capacity);
  const isFull = occupancy >= 100;
  const enrolled = isPreinscribed(course.id);

  const handleToggle = () => {
    enrolled ? removePreinscription(course.id) : addPreinscription(course);
  };

  return (
    <main className={styles.main}>
      <button className={styles.back} onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <div className={styles.card}>
        {/* Encabezado */}
        <div className={styles.cardHeader}>
          <div className={styles.tags}>
            <span className={styles.category}>{course.category}</span>
            <span
              className={styles.level}
              style={{ background: getLevelColor(course.level) }}
            >
              {course.level}
            </span>
          </div>
          <h1 className={styles.title}>{course.title}</h1>
          <p className={styles.description}>{course.description}</p>
        </div>

        {/* Info detallada */}
        <div className={styles.infoGrid}>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>👨‍🏫</span>
            <div>
              <p className={styles.infoLabel}>Docente</p>
              <p className={styles.infoValue}>{course.teacher.name}</p>
              <p className={styles.infoSub}>{course.teacher.email}</p>
            </div>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>📚</span>
            <div>
              <p className={styles.infoLabel}>Créditos</p>
              <p className={styles.infoValue}>{course.credits}</p>
            </div>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>🕐</span>
            <div>
              <p className={styles.infoLabel}>Horario</p>
              <p className={styles.infoValue}>{course.schedule}</p>
            </div>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.infoIcon}>📅</span>
            <div>
              <p className={styles.infoLabel}>Duración</p>
              <p className={styles.infoValue}>{course.duration}</p>
            </div>
          </div>
        </div>

        {/* Barra de ocupación */}
        <div className={styles.occupancy}>
          <div className={styles.occupancyHeader}>
            <span>Ocupación del curso</span>
            <span style={{ color: getOccupancyColor(occupancy) }}>{occupancy}%</span>
          </div>
          <div className={styles.bar}>
            <div
              className={styles.barFill}
              style={{
                width: `${Math.min(occupancy, 100)}%`,
                background: getOccupancyColor(occupancy),
              }}
            />
          </div>
          <p className={styles.seats}>
            {course.enrolled} inscritos de {course.capacity} cupos
            {isFull && <span className={styles.fullTag}> · Sin cupo</span>}
          </p>
        </div>

        {/* Acción */}
        <button
          className={`${styles.actionBtn} ${enrolled ? styles.removeBtn : isFull ? styles.disabledBtn : styles.addBtn}`}
          onClick={handleToggle}
          disabled={isFull && !enrolled}
        >
          {enrolled
            ? '✓ Quitar de mi selección'
            : isFull
            ? 'Sin cupo disponible'
            : '+ Agregar a mi selección'}
        </button>
      </div>
    </main>
  );
};

export default CourseDetail;
