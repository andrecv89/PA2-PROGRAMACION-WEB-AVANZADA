# 🎓 Portal del Estudiante — PA3

Aplicación SPA (Single Page Application) desarrollada en **React** con navegación mediante **React Router v6** y gestión de estado global con **Context API**.

---

## 🚀 Instalación y ejecución

```bash
# 1. Clonar el repositorio
git clone https://github.com/andrecv89/portal-estudiante.git
cd portal-estudiante

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo desarrollo
npm run dev
# Abre http://localhost:5173

# 4. Compilar para producción
npm run build
npm run preview
```

---

## 📁 Estructura del proyecto

```
portal-estudiante/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.jsx                         # Componente raíz
    ├── main.jsx                        # Punto de entrada React
    ├── index.css                       # Estilos globales / reset
    ├── context/
    │   └── CourseContext.jsx           # Context API - estado global
    ├── data/
    │   └── courses.js                  # Datos mock de cursos
    ├── hooks/
    │   ├── useLocalStorage.js          # Hook personalizado persistencia
    │   └── useDebounce.js              # Hook personalizado búsqueda
    ├── utils/
    │   └── helpers.js                  # Funciones de utilidad
    ├── routes/
    │   └── AppRouter.jsx               # Configuración React Router
    ├── components/                     # Componentes reutilizables
    │   ├── Navbar.jsx / .module.css
    │   ├── CourseCard.jsx / .module.css
    │   ├── SearchBar.jsx / .module.css
    │   ├── Loader.jsx / .module.css
    │   └── Footer.jsx / .module.css
    └── pages/                          # Vistas / páginas
        ├── Home.jsx / .module.css
        ├── CourseCatalog.jsx / .module.css
        ├── CourseDetail.jsx / .module.css
        ├── Preinscription.jsx / .module.css
        └── NotFound.jsx / .module.css
```

---

## 🗺️ Flujo de navegación

```
/               → Home          (estadísticas + cursos destacados)
/cursos         → CourseCatalog (lista completa + búsqueda + filtro)
/cursos/:id     → CourseDetail  (detalle completo del curso)
/preinscripcion → Preinscription (selección del estudiante)
*               → NotFound      (404)
```

La navegación ocurre **sin recarga de página** gracias a React Router. El `<Navbar>` usa `<NavLink>` para resaltar la ruta activa automáticamente.

---

## 🔄 Gestión de estado (Context API)

El `CourseContext` provee a toda la aplicación:

| Estado | Descripción |
|---|---|
| `courses` | Lista completa de cursos cargados |
| `filteredCourses` | Cursos filtrados por búsqueda y categoría |
| `preinscriptions` | Cursos en la selección del estudiante |
| `loading` | Estado de carga inicial |
| `searchTerm` | Texto de búsqueda actual |
| `selectedCategory` | Categoría seleccionada |

Acciones disponibles: `addPreinscription`, `removePreinscription`, `isPreinscribed`, `setSearchTerm`, `setSelectedCategory`.

La preinscripción se **persiste en localStorage** para sobrevivir recargas de página.

---

## ⚛️ Hooks utilizados

| Hook | Dónde | Propósito |
|---|---|---|
| `useState` | Context, páginas | Estado local y global |
| `useEffect` | Context, CourseDetail | Carga de datos, sincronización |
| `useContext` | Componentes / páginas | Consumir el Context |
| `useNavigate` | CourseCard, páginas | Navegación programática |
| `useParams` | CourseDetail | Leer el `:id` de la URL |
| `useLocalStorage` (custom) | Context | Persistir preinscripciones |
| `useDebounce` (custom) | Disponible en hooks/ | Optimizar búsquedas |

---

## 🧩 Componentes funcionales

El proyecto incluye **más de 5 componentes reutilizables**:

1. **Navbar** — navegación principal con badge de selección
2. **CourseCard** — tarjeta de curso con barra de ocupación y botón de preinscripción
3. **SearchBar** — campo de búsqueda + filtros por categoría
4. **Loader** — spinner de carga animado
5. **Footer** — pie de página institucional
6. **AppRouter** — configuración centralizada de rutas

---

## 🛠️ Tecnologías

- **React 18** — componentes funcionales y Hooks
- **React Router v6** — navegación SPA, rutas anidadas
- **Vite** — bundler y servidor de desarrollo
- **CSS Modules** — estilos encapsulados por componente
- **localStorage** — persistencia de preinscripciones

