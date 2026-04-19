# Cuadernillo Digital Interactivo

> "Uso responsable de la tecnología en el hogar" - Guía educativa para familias

[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

## 📚 Descripción

Cuadernillo digital interactivo diseñado para enseñar a las familias el uso responsable de dispositivos móviles, fomentar hábitos digitales saludables y promover el uso de herramientas educativas disponibles en internet.

### Objetivos

- 💡 Concientizar sobre la importancia del uso responsable de la tecnología
- 📱 Identificar problemas derivados del mal uso de dispositivos
- ✅ Proporcionar recomendaciones prácticas para familias
- 🎓 Dirigir a herramientas educativas gratuitas y de calidad
- 📹 Complementar con contenido audiovisual educativo

## 🛠️ Tecnologías

- **Framework:** React 18 + Vite
- **Estilos:** TailwindCSS 4
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React
- **Persistencia:** localStorage (sin backend)

## 🚀 Instalación

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd cuadernillo-tecnologia

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 📁 Estructura del Proyecto

```
src/
├── componentes/           # Componentes reutilizables
│   ├── Navbar.jsx        # Barra de navegación + progreso
│   └── PageNavigation.jsx # Navegación Anterior/Siguiente
├── paginas/              # Páginas del cuadernillo
│   ├── Cover.jsx         # Portada
│   ├── Introduction.jsx  # Introducción
│   ├── Importance.jsx    # Importancia de la tecnología
│   ├── Problems.jsx      # Problemas del mal uso
│   ├── Recommendations.jsx # Recomendaciones interactivas
│   ├── EducationalTools.jsx # Herramientas educativas
│   ├── EducationalVideos.jsx # Videos educativos
│   ├── PracticalActivity.jsx # Actividad práctica
│   ├── FamilyCommitment.jsx # Compromiso familiar
│   └── Conclusion.jsx    # Conclusión
├── ganchos/              # Hooks personalizados
│   └── useLocalStorage.js
├── App.jsx               # Componente principal
└── index.css             # Estilos globales
```

## 📋 Secciones del Cuadernillo

| # | Sección | Descripción |
|---|---------|-------------|
| 1 | Portada | Título, autor (José Antonio Rivera Urbina - UNAD 2026), botón comenzar |
| 2 | Introducción | Explicación del uso de la tecnología en la vida diaria |
| 3 | Importancia | Tarjetas con iconos sobre los beneficios de la tecnología |
| 4 | Problemas | Lista con iconos de advertencia sobre el mal uso |
| 5 | Recomendaciones | Lista de verificación interactiva |
| 6 | Herramientas Educativas | Enlaces reales a plataformas (YouTube, Khan Academy, Coursera, Platzi, Google Classroom, Duolingo) |
| 7 | Videos Educativos | Videos embebidos de YouTube sobre hábitos digitales |
| 8 | Actividad Práctica | Formulario con entradas guardadas en localStorage |
| 9 | Compromiso Familiar | Registro del nombre familiar con mensaje de éxito |
| 10 | Conclusión | Mensaje final y celebración |

## ✨ Características

- 🎨 **Diseño moderno** con gradientes azul/verde
- 🌙 **Modo oscuro** disponible
- 📱 **Responsive** para móvil y escritorio
- 🎬 **Animaciones suaves** con Framer Motion
- 💾 **Persistencia de datos** en localStorage
- 🔗 **Enlaces funcionales** a plataformas educativas reales
- 🎥 **Videos embebidos** de YouTube
- ✅ **Lista interactiva** de recomendaciones

## 🎨 Paleta de Colores

- **Primario:** Blue 500 (#3b82f6)
- **Secundario:** Emerald 500 (#10b981)
- **Fondo claro:** Gradiente de blue-50 a emerald-50
- **Fondo oscuro:** Slate 900 (#0f172a)

## 📄 Licencia

MIT License - Created by José Antonio Rivera Urbina - UNAD 2026

---

<div align="center">

Made with ❤️ for families

</div>