import { useNavigate } from 'react-router-dom';
import { useCourses } from '../context/CourseContext';
import { getOccupancyPercent, getOccupancyColor, getLevelColor } from '../utils/helpers';
import styles from './CourseCard.module.css';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const { addPreinscription, removePreinscription, isPreinscribed } = useCourses();

  const occupancy = getOccupancyPercent(course.enrolled, course.capacity);
  const isFull = occupancy >= 100;
  const enrolled = isPreinscribed(course.id);

  const handleToggle = (e) => {
    e.stopPropagation();
    enrolled ? removePreinscription(course.id) : addPreinscription(course);
  };

  return (
    <div className={styles.card} onClick={() => navigate(`/cursos/${course.id}`)}>
      {/* Header con categoría y nivel */}
      <div className={styles.cardHeader}>
        <span className={styles.category}>{course.category}</span>
        <span
          className={styles.level}
          style={{ background: getLevelColor(course.level) }}
        >
          {course.level}
        </span>
      </div>

      {/* Título y descripción */}
      <h3 className={styles.title}>{course.title}</h3>
      <p className={styles.description}>{course.description}</p>

      {/* Docente */}
      <p className={styles.teacher}>👨‍🏫 {course.teacher.name}</p>

      {/* Info: créditos y horario */}
      <div className={styles.meta}>
        <span>📚 {course.credits} créditos</span>
        <span>🕐 {course.duration}</span>
      </div>

      {/* Barra de ocupación */}
      <div className={styles.occupancyBar}>
        <div
          className={styles.occupancyFill}
          style={{
            width: `${Math.min(occupancy, 100)}%`,
            background: getOccupancyColor(occupancy),
          }}
        />
      </div>
      <p className={styles.occupancyText}>
        {course.enrolled}/{course.capacity} inscritos
        {isFull && <span className={styles.fullBadge}> · LLENO</span>}
      </p>

      {/* Botón preinscripción */}
      <button
        className={`${styles.btn} ${enrolled ? styles.btnRemove : styles.btnAdd} ${isFull && !enrolled ? styles.btnDisabled : ''}`}
        onClick={handleToggle}
        disabled={isFull && !enrolled}
      >
        {enrolled ? '✓ Quitar de mi selección' : isFull ? 'Sin cupo disponible' : '+ Agregar a mi selección'}
      </button>
    </div>
  );
};

export default CourseCard;
