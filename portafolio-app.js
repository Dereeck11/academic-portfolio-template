(function () {
    "use strict";

    const data = typeof PORTAFOLIO_DATA !== "undefined" ? PORTAFOLIO_DATA : null;
    if (!data) return;

    /* -------------------------------------------------------
       UTILIDADES
    ------------------------------------------------------- */
    function escapeHtml(text) {
        const div = document.createElement("div");
        div.textContent = text;
        return div.innerHTML;
    }

    function crearBotonDocumento(link, claseExtra) {
        if (!link) {
            return `<span class="badge text-bg-secondary">Pendiente de agregar</span>`;
        }
        return `<a href="${escapeHtml(link)}" target="_blank" rel="noopener"
                   class="btn-upnfm-primary ${claseExtra || ""}">
                    <i class="bi bi-eye"></i>Ver Documento
                </a>`;
    }

    /* -------------------------------------------------------
       TARJETA CONTENIDO
    ------------------------------------------------------- */
    function crearTarjetaContenido(doc, index, claseCol) {
        const col = claseCol || "col-md-6";
        const boton = crearBotonDocumento(doc.link, "");
        return `
            <div class="${col}" data-aos="fade-up" data-aos-delay="${index * 60}">
                <div class="doc-card">
                    <div class="doc-preview">
                        <div class="doc-icon">
                            <i class="bi ${escapeHtml(doc.icono)}"></i>
                        </div>
                    </div>
                    <div class="doc-info">
                        <h5>${escapeHtml(doc.titulo)}</h5>
                        ${boton}
                    </div>
                </div>
            </div>`;
    }

    function columnasPorCantidad(total) {
        if (total <= 2) return "col-md-6 col-12";
        if (total === 3) return "col-lg-4 col-md-6 col-12";
        if (total === 4) return "col-lg-6 col-md-6 col-12";
        return "col-lg-4 col-md-6 col-12";
    }

    /* -------------------------------------------------------
       RENDER — DATOS GENERALES
    ------------------------------------------------------- */

    // Iconos para los datos solicitados en la portada
    const DATO_ICONOS = [
        "bi-person-fill",
        "bi-card-text",
        "bi-envelope",
        "bi-telephone",
        "bi-mortarboard-fill",
        "bi-book-fill",
        "bi-geo-alt-fill",
        "bi-layers-fill",
        "bi-pin-map-fill",
        "bi-person-workspace",
        "bi-person-badge",
        "bi-person-check-fill",
        "bi-person-check"
    ];

    function obtenerCamposProfesor() {
        const estudiante = data.estudiante;
        return [
            ["NOMBRE COMPLETO", estudiante.nombre],
            ["DNI", estudiante.dni],
            ["CORREO", estudiante.correo],
            ["TELÉFONO", estudiante.telefono],
            ["TÍTULO", estudiante.titulo],
            ["ÁREA O ESPECIALIDAD", estudiante.area],
            ["SEDE", estudiante.sede],
            ["SECCIÓN", estudiante.seccion],
            ["LUGAR", estudiante.lugar],
            ["PROFESOR(A) TITULAR", estudiante.profesorTitular],
            ["PROFESOR(A) DE PRÁCTICA", estudiante.profesorPractica],
            ["SUPERVISOR(A)", estudiante.profesorSupervisor],
            ["CENTRO DE PRÁCTICA Y GRADO", estudiante.centroPractica + " — " + estudiante.grado]
        ];
    }

    function renderCamposProfesor() {
        return obtenerCamposProfesor().map(function (item, i) {
            const valor = item[1] || "PENDIENTE DE COMPLETAR";
            return `
                <div class="dato-item-v2" data-aos="fade-left" data-aos-delay="${80 + i * 45}">
                    <div class="dato-icon">
                        <i class="bi ${DATO_ICONOS[i] || "bi-dot"}"></i>
                    </div>
                    <div class="dato-content">
                        <span class="dato-label-v2">${escapeHtml(item[0])}</span>
                        <span class="dato-valor-v2">${escapeHtml(valor)}</span>
                    </div>
                </div>`;
        }).join("");
    }

    function renderDatosGenerales() {
        const container = document.getElementById("datos-lista-container");
        if (container) {
            container.innerHTML = renderCamposProfesor();
        }

        const lugarEl = document.getElementById("footer-lugar");
        const fechaEl = document.getElementById("footer-fecha");
        if (lugarEl) lugarEl.textContent = data.estudiante.lugar;
        if (fechaEl) fechaEl.textContent = data.estudiante.fechaPortada;
    }

    /* -------------------------------------------------------
       RENDER — SECCIONES DE CONTENIDO
    ------------------------------------------------------- */
    function renderDocumentosGrid(documentos, colClass) {
        const col = colClass || columnasPorCantidad(documentos.length);
        return `<div class="row g-3">
            ${documentos.map(function (doc, i) {
                return crearTarjetaContenido(doc, i, col);
            }).join("")}
        </div>`;
    }

    function tituloSeccionHTML(seccion) {
        const subtitulo = seccion.subtitulo
            ? `<p class="section-subtitle">${escapeHtml(seccion.subtitulo)}</p>`
            : "";
        return `
            <div class="section-header-v2" data-aos="fade-up">
                <h2 class="section-title-v2">${escapeHtml(seccion.titulo)}</h2>
                ${subtitulo}
                <div class="title-bar">
                    <div class="bar-line"></div>
                    <div class="bar-dot"></div>
                    <div class="bar-line right"></div>
                </div>
            </div>`;
    }

    function renderSeccionContenido(seccion) {
        const temaClass = seccion.tema ? ` section-tema-${escapeHtml(seccion.tema)}` : "";
        let html = `
            <section id="${escapeHtml(seccion.id)}" class="content-section py-5${temaClass}">
                <div class="container-fluid px-4 px-lg-5">
                    ${tituloSeccionHTML(seccion)}`;

        if (seccion.descripcion) {
            html += `
                    <div class="row mb-5">
                        <div class="col-12" data-aos="fade-up" data-aos-delay="80">
                            <div class="intro-card">
                                <p class="intro-text">
                                    ${escapeHtml(seccion.descripcion)}
                                </p>
                            </div>
                        </div>
                    </div>`;
        }

        if (seccion.documentos && seccion.documentos.length) {
            // Separar documentos normales de los que tienen anexos internos
            const docsSimplesPreAnexos = [];
            let docAnexo = null;
            const docsSimplesPostAnexos = [];
            let encontrado = false;

            seccion.documentos.forEach(function (doc) {
                if (doc.anexos) {
                    docAnexo = doc;
                    encontrado = true;
                } else if (!encontrado) {
                    docsSimplesPreAnexos.push(doc);
                } else {
                    docsSimplesPostAnexos.push(doc);
                }
            });

            if (docsSimplesPreAnexos.length) {
                html += renderDocumentosGrid(docsSimplesPreAnexos);
            }

            if (docAnexo) {
                // Tarjeta principal del grupo de anexos
                // Después de la tarjeta principal, renderizamos cada anexo como tarjeta independiente
                const anexosHTML = docAnexo.anexos && docAnexo.anexos.length ? renderDocumentosGrid(docAnexo.anexos) : "";
                html += anexosHTML;
                html += `
                    <div class="subseccion-v2">
                        <div class="text-center mb-4" data-aos="fade-up">
                            <span class="subseccion-label"><i class="bi ${escapeHtml(docAnexo.icono)} me-1"></i>${escapeHtml(docAnexo.titulo)}</span>
                            ${docAnexo.subtitulo ? `<p class="subseccion-desc mt-2">${escapeHtml(docAnexo.subtitulo)}</p>` : ""}
                        </div>
                        ${renderDocumentosGrid(docAnexo.anexos, "col-lg-3 col-md-6 col-12")}
                    </div>`;
            }

            if (docsSimplesPostAnexos.length) {
                html += renderDocumentosGrid(docsSimplesPostAnexos);
            }
        }

        if (seccion.subsecciones) {
            seccion.subsecciones.forEach(function (sub) {
                html += `
                    <div class="subseccion-v2">
                        <div class="text-center mb-4" data-aos="fade-up">
                            <span class="subseccion-label">${escapeHtml(sub.etiqueta || "Anexos")}</span>
                            <h3 class="subseccion-titulo-v2">${escapeHtml(sub.titulo)}</h3>
                            <p class="subseccion-desc">${escapeHtml(sub.descripcion)}</p>
                        </div>
                        ${renderDocumentosGrid(sub.documentos, "col-lg-4 col-md-6 col-12")}
                    </div>`;
            });
        }

        if (seccion.documentosFinales && seccion.documentosFinales.length) {
            html += `
                    <div class="documentos-finales-wrap" data-aos="fade-up" data-aos-delay="60">
                        <div class="documentos-finales-label">Documento Final</div>
                        <div class="row g-4 justify-content-center">
                            ${seccion.documentosFinales.map(function (doc, i) {
                                return crearTarjetaContenido(doc, i, "col-md-4 col-sm-8 col-10");
                            }).join("")}
                        </div>
                    </div>`;
        }

        html += `</div></section>`;
        return html;
    }

    function renderContenidoPrincipal() {
        const container = document.getElementById("contenido-principal");
        if (!container) return;
        container.innerHTML = data.secciones
            .map(renderSeccionContenido)
            .join("");
    }

    /* -------------------------------------------------------
       RENDER — NAVEGACIÓN
    ------------------------------------------------------- */
    function renderNavegacion() {
        document.querySelectorAll("[data-nav-render]").forEach(function (navList) {
            navList.innerHTML = `
                <li class="nav-item">
                    <a class="nav-link" href="index.html">
                        <i class="bi bi-arrow-left-circle-fill"></i>VOLVER A PORTADA
                    </a>
                </li>
                ${data.navegacion.map(function (item) {
                    return `
                        <li class="nav-item">
                            <a class="nav-link" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">
                                <i class="bi ${escapeHtml(item.icono)}"></i>${escapeHtml(item.label)}
                            </a>
                        </li>`;
                }).join("")}`;
        });
    }

    function initScrollSpy() {
        var sections = data.navegacion.map(function (item) {
            return document.getElementById(item.id);
        }).filter(Boolean);

        if (!sections.length) return;

        function onScroll() {
            var scrollY = window.scrollY + 120;
            var current = sections[0].id; // default to first

            sections.forEach(function (section) {
                if (section.offsetTop <= scrollY) {
                    current = section.id;
                }
            });

            document.querySelectorAll("[data-nav-render] .nav-link[data-section]").forEach(function (link) {
                if (link.dataset.section === current) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll(); // run once on load
    }

    /* -------------------------------------------------------
       INIT
    ------------------------------------------------------- */
    function initScrollNav() {
        const nav = document.getElementById("mainNav");
        if (!nav) return;
        function onScroll() {
            nav.classList.toggle("scrolled", window.scrollY > 60);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
    }

    function initPagina() {
        renderDatosGenerales();
        renderContenidoPrincipal();
        renderNavegacion();
        initScrollSpy();
        initScrollNav();

        if (typeof AOS !== "undefined") {
            if (!window.__aosInitialized) {
                AOS.init({ duration: 750, once: true, offset: 90 });
                window.__aosInitialized = true;
            } else {
                AOS.refresh();
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initPagina);
    } else {
        initPagina();
    }
})();
