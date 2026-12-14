# Academic Portfolio Template — Portafolio Web Interactivo (HTML5 / CSS3 / JS Vanilla)

![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-Modular%20%2B%20Animations-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla%20ES6-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub%20Pages%20CI%2FCD-222222?logo=githubpages&logoColor=white)

Plantilla web responsiva e interactiva para **portafolios académicos y de práctica profesional**, construida sin frameworks pesados utilizando arquitectura **data-driven** (`portafolio-data.js` separado de la capa de renderizado `portafolio-app.js`), animaciones CSS modulares (`animations.css`, `components.css`, `styles.css`), fondo interactivo de partículas en Canvas (`particles.js`) y navegación lateral responsiva (sidebar fijo en escritorio + offcanvas móvil).

> **Demo en vivo (GitHub Pages):** https://dereeck11.github.io/academic-portfolio-template/  
> *(Todos los nombres, documentos y enlaces de esta demostración han sido anonimizados.)*

---

## Características Frontend

- **Separación Datos / UI (`portafolio-data.js` → `portafolio-app.js`):** actualiza todo el contenido del portafolio editando un único objeto JSON/JS sin tocar HTML.
- **Diseño Responsivo y Accesible:** Bootstrap 5.3 grid + menú *offcanvas* móvil, soporte de animaciones suaves con AOS y partículas Canvas personalizadas (`particles.js`).
- **Despliegue Automatizado:** incluye workflow de **GitHub Actions** (`.github/workflows/pages.yml`) que valida la integridad del sitio y publica automáticamente en **GitHub Pages** en cada `push` a `main`.

---

## Autor

**Dereeck Baruc Laínez Castellanos**  
Estudiante de Ingeniería en Computación — Universidad Tecnológica de Honduras (UTH)  
GitHub: [@Dereeck11](https://github.com/Dereeck11)
