/**
 * Plantilla de datos de demostración para Portafolio Académico Interactivo.
 * Todos los datos, correos y enlaces son ficticios (demo) y pueden personalizarse fácilmente.
 */
const PORTAFOLIO_DATA = {
    logo: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/icons/mortarboard-fill.svg",

    estudiante: {
        nombre: "MARÍA ALEJANDRA DEMO CASTILLO",
        dni: "0000-0000-00000",
        correo: "estudiante.demo@universidad.example",
        telefono: "+504 0000-0000",
        titulo: "LICENCIATURA EN EDUCACIÓN BÁSICA",
        area: "EDUCACIÓN BÁSICA — PRIMER Y SEGUNDO CICLO",
        registro: "2026-0000-0001",
        carrera: "PROFESORADO EN EDUCACIÓN BÁSICA EN EL GRADO DE LICENCIATURA",
        asignatura: "PRÁCTICA PROFESIONAL SUPERVISADA",
        sede: "SEDE REGIONAL DEMO",
        seccion: "A1",
        centroPractica: "CENTRO EDUCATIVO MODELO",
        lugar: "CIUDAD DEMO, HONDURAS",
        grado: "QUINTO GRADO",
        profesorPractica: "LIC. LAURA MENDOZA (DEMO)",
        profesorSupervisor: "MSC. CARLOS RAMÍREZ (DEMO)",
        profesorTitular: "LIC. SOFÍA HERRERA (DEMO)",
        fechaPortada: "NOVIEMBRE 2026"
    },

    secciones: [
        {
            id: "tabla-contenidos",
            titulo: "II. TABLA DE CONTENIDOS",
            subtitulo: "Reflexión, fundamentación y perfil docente",
            tema: "gris",
            descripcion: "Documentos de reflexión personal, fundamentación filosófica y presentación del perfil académico.",
            documentos: [
                { titulo: "II.1 Introducción", icono: "bi-journals", link: "#tabla-contenidos" },
                { titulo: "II.2 Visión y misión institucional", icono: "bi-eye", link: "#tabla-contenidos" },
                { titulo: "II.3 Filosofía de la enseñanza", icono: "bi-lightbulb", link: "#tabla-contenidos" },
                { titulo: "II.4 Objetivos Generales de Práctica", icono: "bi-bullseye", link: "#tabla-contenidos" },
                { titulo: "II.5 FODA personal", icono: "bi-diagram-3", link: "#tabla-contenidos" },
                { titulo: "II.6 Currículum vitae", icono: "bi-person-lines-fill", link: "#tabla-contenidos" }
            ]
        },
        {
            id: "materiales-grado",
            titulo: "III. MATERIALES DE GRADO",
            subtitulo: "Documentación del aula y organización escolar",
            tema: "amarillo",
            descripcion: "Documentos que organizan la vida del aula: listado de estudiantes, control de evaluaciones y horarios.",
            documentos: [
                { titulo: "III.1 Lista de educandos", icono: "bi-people", link: "#materiales-grado" },
                { titulo: "III.2 Control de Acumulativos", icono: "bi-table", link: "#materiales-grado" },
                { titulo: "III.3 Horario de clases", icono: "bi-calendar-week", link: "#materiales-grado" }
            ]
        },
        {
            id: "diagnosticos",
            titulo: "IV. DIAGNÓSTICOS",
            subtitulo: "Conocimiento del contexto y del aprendizaje",
            tema: "morado",
            descripcion: "Instrumentos para conocer la institución, observar la práctica docente y evaluar aprendizajes.",
            documentos: [
                { titulo: "IV.1 Diagnóstico institucional", icono: "bi-building-check", link: "#diagnosticos" },
                { titulo: "IV.2 Guía de observación de clases", icono: "bi-clipboard-check", link: "#diagnosticos" },
                { titulo: "IV.3 Pruebas diagnósticas", icono: "bi-file-earmark-text", link: "#diagnosticos" },
                { titulo: "IV.4 Informe de diagnóstico y toma de decisiones", icono: "bi-file-earmark-bar-graph", link: "#diagnosticos" }
            ]
        },
        {
            id: "metodologia",
            titulo: "V. METODOLOGÍA DE ENSEÑANZA-APRENDIZAJE Y EVALUACIÓN",
            subtitulo: "Planificación, recursos y evaluación del proceso",
            tema: "azul",
            descripcion: "Cronograma, planes de clase, instrumentos de evaluación y materiales didácticos utilizados.",
            documentos: [
                { titulo: "V.1 Cronograma de la Práctica Profesional", icono: "bi-calendar-range", link: "#metodologia" },
                { titulo: "V.2 Tabla de contenidos por área", icono: "bi-table", link: "#metodologia" },
                { titulo: "V.3 Planes de Clase", icono: "bi-journal-bookmark", link: "#metodologia" },
                { titulo: "V.4 Instrumentos de Evaluación y Rúbricas", icono: "bi-card-checklist", link: "#metodologia" },
                { titulo: "V.5 Hojas de trabajo", icono: "bi-file-earmark-ruled", link: "#metodologia" },
                { titulo: "V.6 Fichas de trabajo", icono: "bi-file-earmark-text", link: "#metodologia" }
            ]
        },
        {
            id: "esfuerzos-mejoras",
            titulo: "VI. ESFUERZOS Y MEJORAS",
            subtitulo: "Evidencias de crecimiento y reflexión continua",
            tema: "naranja",
            descripcion: "Evidencias de formación continua, diarios reflexivos y documentación de crecimiento profesional.",
            documentos: [
                { titulo: "VI.1 Capacitaciones (evidencias)", icono: "bi-laptop", link: "#esfuerzos-mejoras" },
                { titulo: "VI.2 Diario Reflexivo", icono: "bi-journal-text", link: "#esfuerzos-mejoras" },
                { titulo: "VI.3 Diario Pedagógico", icono: "bi-book", link: "#esfuerzos-mejoras" },
                { titulo: "VI.4 Proyecto de Carrera", icono: "bi-easel2", link: "#esfuerzos-mejoras" }
            ],
            subsecciones: [
                {
                    etiqueta: "VI.5 Anexos",
                    titulo: "Anexos",
                    descripcion: "Ficha de supervisión, reflexión final y galería de evidencias",
                    documentos: [
                        { titulo: "Ficha de supervisión", icono: "bi-clipboard2-check", link: "#esfuerzos-mejoras" },
                        { titulo: "Reflexión final", icono: "bi-chat-square-quote", link: "#esfuerzos-mejoras" },
                        { titulo: "Galería de evidencias en aula", icono: "bi-camera", link: "#esfuerzos-mejoras" }
                    ]
                }
            ]
        }
    ],

    navegacion: [
        { id: "tabla-contenidos",  label: "II. CONTENIDOS",    icono: "bi-list-ul" },
        { id: "materiales-grado",  label: "III. MATERIALES",   icono: "bi-folder2-open" },
        { id: "diagnosticos",      label: "IV. DIAGNÓSTICOS",  icono: "bi-clipboard-data" },
        { id: "metodologia",       label: "V. METODOLOGÍA",    icono: "bi-journal-check" },
        { id: "esfuerzos-mejoras", label: "VI. ESFUERZOS",     icono: "bi-graph-up-arrow" }
    ]
};
