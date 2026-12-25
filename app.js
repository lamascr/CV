// ============================================
// INICIALIZACIÓN Y CONFIGURACIÓN GLOBAL
// ============================================
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    // Inicializar todas las funcionalidades
    initPreloader();
    initMobileMenu();
    initSmoothScroll();
    initScrollAnimations();
    initScrollProgress();
    initDarkMode();
    initLanguageToggle();
    initParticleSystem();
    initContactForm();
    initTypingEffect();
    initProgressBars();
    initParallaxEffects();
    initScrollToTop();
    initToastNotifications();
    initCopyToClipboard();
    initKeyboardShortcuts();
    initPWAFeatures();
    initAccessibilityFeatures();
    initMagneticEffect();
    initSpotlight();
    initScrollSpy();
    initAboutCarousel();

    // Configurar el tema inicial
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);

    // Configurar idioma inicial
    const savedLanguage = localStorage.getItem('language') || 'es';
    setLanguage(savedLanguage);

    // Configurar el scroll inicial
    updateScrollProgress();

    // Añadir clase de loaded al body
    document.body.classList.add('loaded');
}

// ============================================
// PRELOADER PREMIUM TÉCNICO
// ============================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;

    const loadingSteps = [
        { text: 'SISTEMA: ON', progress: 5 },
        { text: 'CARGANDO MÓDULOS...', progress: 15 },
        { text: 'SYNC: GEOMETRÍA CAD', progress: 25 },
        { text: 'ANALIZANDO ESTRUCTURAS...', progress: 40 },
        { text: 'ESTABLECIENDO PROTOCOLOS...', progress: 55 },
        { text: 'OPTIMIZANDO RENDIMIENTO...', progress: 70 },
        { text: 'GENERANDO EXPERIENCIA...', progress: 85 },
        { text: 'SISTEMA LISTO', progress: 100 }
    ];

    let currentStep = 0;
    const statusText = document.querySelector('.loading-status');
    const progressBar = document.querySelector('.loading-progress');

    const updateStep = () => {
        if (currentStep >= loadingSteps.length) {
            finishLoading();
            return;
        }

        const step = loadingSteps[currentStep];

        // Efecto glitch en el texto durante el cambio
        if (statusText) {
            statusText.classList.add('glitch-text');
            setTimeout(() => {
                statusText.textContent = step.text;
                statusText.classList.remove('glitch-text');
            }, 150);
        }

        if (progressBar) {
            progressBar.style.width = step.progress + '%';
        }

        currentStep++;

        // Tiempos variables para más realismo
        const nextDelay = Math.random() * 400 + 300;
        setTimeout(updateStep, nextDelay);
    };

    const finishLoading = () => {
        setTimeout(() => {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
                document.body.classList.add('page-loaded');
                initEntranceAnimations();
            }, 800);
        }, 600);
    };

    // Iniciar secuencia
    setTimeout(updateStep, 500);
}

// ============================================
// ANIMACIONES DE ENTRADA
// ============================================
function initEntranceAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('animated');
        }, index * 100);
    });
}

// ============================================
// NAVEGACIÓN MÓVIL
// ============================================
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');

            // Animar el icono del menú
            const icon = this.querySelector('svg');
            if (navLinks.classList.contains('active')) {
                icon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
            } else {
                icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
            }
        });

        // Cerrar el menú al hacer clic en un enlace
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach(item => {
            item.addEventListener('click', function () {
                navLinks.classList.remove('active');
                const icon = mobileMenuToggle.querySelector('svg');
                icon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
            });
        });
    }
}

// ============================================
// SCROLL SUAVE
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// INTERSECTION OBSERVER PARA ANIMACIONES
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Si es un contenedor con hijos para animar de forma escalonada
                if (entry.target.classList.contains('experience-timeline') ||
                    entry.target.classList.contains('education-grid') ||
                    entry.target.classList.contains('skills-grid') ||
                    entry.target.classList.contains('projects-grid') ||
                    entry.target.classList.contains('about-stats')) {

                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        setTimeout(() => {
                            child.classList.add('animated');
                        }, index * 100);
                    });
                } else {
                    entry.target.classList.add('animated');
                }

                // Animaciones específicas
                if (entry.target.classList.contains('skill-progress')) {
                    animateSkillBar(entry.target);
                }

                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observar elementos animables
    const animatedElements = document.querySelectorAll('.animate-on-scroll, .experience-timeline, .education-grid, .projects-grid, .about-stats');
    animatedElements.forEach(el => observer.observe(el));
}

function animateSkillBar(bar) {
    const level = bar.getAttribute('data-level') || 0;
    const skillItem = bar.closest('.skill-item');
    const levelDisplay = skillItem ? skillItem.querySelector('.skill-level') : null;

    setTimeout(() => {
        bar.style.width = level + '%';

        // Animar el número si existe
        if (levelDisplay) {
            let current = 0;
            const step = level / 30;
            const timer = setInterval(() => {
                current += step;
                if (current >= level) {
                    levelDisplay.textContent = level + '%';
                    clearInterval(timer);
                } else {
                    levelDisplay.textContent = Math.floor(current) + '%';
                }
            }, 30);
        }
    }, 200);
}

function animateCounter(element) {
    const target = parseInt(element.textContent);
    const increment = target / 50;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
        }
    }, 30);
}

// ============================================
// DARK MODE
// ============================================
function initDarkMode() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', toggleTheme);
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);

    // Animar el toggle
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        themeToggle.style.transform = 'scale(0.8)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    }
}

// ============================================
// TOGGLE DE IDIOMAS
// ============================================
function initLanguageToggle() {
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
}

function setLanguage(lang) {
    localStorage.setItem('language', lang);

    // Actualizar botones
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    // Actualizar contenido
    updatePageContent(lang);

    // Animar el cambio
    const languageToggle = document.querySelector('.language-toggle');
    if (languageToggle) {
        languageToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            languageToggle.style.transform = 'scale(1)';
        }, 150);
    }
}

function updatePageContent(lang) {
    const translations = getTranslations();
    const elements = document.querySelectorAll('[data-translate]');

    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });
}

function getTranslations() {
    return {
        es: {
            'nav-home': 'Inicio', 'nav-experience': 'Experiencia', 'nav-skills': 'Habilidades', 'nav-linkedin': 'Actividad', 'nav-contact': 'Contacto', 'hero-name': 'Carlos Lamas', 'hero-title': 'Ingeniero Mecánico', 'hero-cta-secondary': 'Descargar CV',
            'about-stat-3-number': '2', 'about-stat-3-label': 'Idiomas',
            'about-stat-4-number': '15+', 'about-stat-4-label': 'Habilidades Técnicas', 'education-1-degree': 'Máster Universitario en Ingeniería del Mantenimiento',
            'certs-title': 'Cursos y Certificaciones',
            'linkedin-title': 'Publicaciones Recientes', 'linkedin-subtitle': 'Mi actividad y conocimientos compartidos en LinkedIn',
            'contact-title': 'Contacto', 'contact-name': 'Nombre', 'contact-email': 'Correo', 'contact-subject': 'Asunto', 'contact-message': 'Mensaje', 'contact-send': 'Enviar',
            'contact-info-1-title': 'Email', 'contact-info-1-text': 'lamascpo@gmail.com', 'contact-info-2-title': 'Ubicación', 'contact-info-3-title': 'LinkedIn', 'contact-info-3-text': 'Carlos Lamas', 'contact-info-4-title': 'Teléfono', 'contact-info-4-text': '+34 672 867 117', 'footer-copyright': '© 2026 Carlos Lamas. Todos los derechos reservados.',
            // Contenido 2026: experiencia, proyectos, formación y habilidades
            'hero-cta-primary': 'Ver proyectos',
            'hero-description': 'Ingeniero mecánico con Máster en Ingeniería del Mantenimiento por la UPV. Experiencia en mantenimiento de planta y oficina técnica, y desarrollo de aplicaciones para la gestión de la documentación de obra.',
            'about-intro-title': 'Ingeniero mecánico en Valencia',
            'about-text-1': 'Experiencia en mantenimiento de planta, con líneas de lavado industrial y maquinaria rotativa, y en oficina técnica dentro del sector de la protección contra incendios. Trabajo previo en diseño de componentes mecánicos y docencia en la Universidad de Holguín, en Cuba.',
            'about-text-2': 'Desarrollo de aplicaciones propias para la gestión de la documentación de obra y el trabajo del equipo de ingeniería. Interés en puestos de mantenimiento con peso en la digitalización y el análisis de datos.',
            'about-stat-1-number': '10',
            'about-stat-1-label': 'Cursos y certificaciones',
            'about-stat-2-number': '4',
            'about-stat-2-label': 'Proyectos digitales',
            'experience-1-date': '06/2026 – actualidad',
            'experience-1-title': 'Ingeniero de Oficina Técnica',
            'experience-1-company': 'Empresa de protección contra incendios',
            'experience-2-date': '03/2025 – 05/2026',
            'experience-2-title': 'Ingeniero Técnico',
            'experience-2-company': 'Bombas Borja, Paterna',
            'experience-3-date': '10/2023 – 02/2025',
            'experience-3-title': 'Oficial de Mantenimiento',
            'experience-3-company': 'Logifruit, Ribarroja',
            'experience-4-date': '12/2022 – 09/2023',
            'experience-4-title': 'Ingeniero de Proyectos y Docente',
            'experience-4-company': 'Empresa Mecánica Héroes del 26 de Julio y Universidad de Holguín, Cuba',
            'nav-projects': 'Proyectos',
            'projects-title': 'Proyectos',
            'projects-subtitle': 'Aplicaciones desarrolladas en el ámbito profesional y académico',
            'pj1-kicker': 'Trabajo Fin de Máster · 2026',
            'pj1-title': 'AGD-TP, gestión de documentación técnica',
            'pj-problem': 'Para qué sirve',
            'pj-solution': 'Cómo funciona',
            'pj1-problem': 'Reunión y control de la ficha técnica, el certificado y el manual de cada equipo de una instalación contra incendios, una tarea lenta cuando se hace a mano y con riesgo de olvidar algún documento.',
            'pj1-solution': 'Lectura de los pedidos, localización de los documentos de cada equipo y avisos de documentación pendiente o caducada. Revisión de los casos dudosos por parte del ingeniero. Programación en Python con reglas propias y un clasificador Naive Bayes.',
            'pj1-m1': '98,7 %',
            'pj1-m1l': 'de acierto en los documentos asociados',
            'pj1-m2': '45 → 6,5 min',
            'pj1-m2l': 'para tramitar un pedido',
            'pj-equipo': 'Equipo',
            'pj-ficha': 'Ficha técnica',
            'pj-cert': 'Certificado',
            'pj-manual': 'Manual',
            'pj-ok': 'Vigente',
            'pj-falta': 'Falta',
            'pj2-status': 'Publicada',
            'pj2-title': 'Extensión de navegador corporativa',
            'pj2-text': 'Página de nueva pestaña con los avisos internos, las noticias del sector y las herramientas del equipo técnico. Publicación de avisos desde SharePoint. Disponible en la Chrome Web Store.',
            'pj3-status': 'En desarrollo',
            'pj3-title': 'Asistente de IA interno',
            'pj3-text': 'Asistente para consultas técnicas basado en la documentación de la empresa.',
            'pj4-status': '2026',
            'pj4-title': 'Calculadoras técnicas',
            'pj4-text': 'Cálculos y tablas de consulta para oficina y obra, sobre detección de incendios, electrotecnia y conectores.',
            'tag-ml': 'Aprendizaje automático',
            'tag-web': 'Aplicación web',
            'tag-pdf': 'Lectura de PDF',
            'tag-ext': 'Extensión de Chrome',
            'tag-gen': 'IA generativa',
            'tag-km': 'Gestión del conocimiento',
            'education-1-year': '09/2025 – 12/2026',
            'education-1-institution': 'Universitat Politècnica de València',
            'education-1-description': 'Fiabilidad de activos, mantenimiento predictivo, diagnóstico de maquinaria rotativa y análisis económico de los planes de mantenimiento. Trabajo Fin de Máster sobre AGD-TP.',
            'education-2-year': '09/2017 – 07/2022',
            'education-2-degree': 'Ingeniería Mecánica',
            'education-2-institution': 'Universidad de Holguín, Cuba',
            'education-2-description': 'Diseño mecánico, termodinámica, fluidos, procesos de fabricación y automatización. Participación en proyectos de energías renovables y eficiencia energética.',
            'edu-done': 'Completado',
            'edu-h1': 'Mantenimiento predictivo',
            'edu-h2': 'Fiabilidad de activos',
            'edu-h3': 'Título universitario',
            'edu-h4': 'Diseño mecánico',
            'contact-info-2-text': '46920 Mislata, Valencia',
            'footer-text': 'Gracias por su visita. Para cualquier consulta profesional, puede utilizar el formulario de contacto.',
            'hero-greeting': 'Portafolio profesional',
            'about-title': 'Perfil Profesional',
            'about-subtitle': 'Trayectoria y especialización',
            'experience-subtitle': 'Trayectoria profesional',
            'education-subtitle': 'Formación académica',
            'contact-subtitle': 'Para ofertas de empleo o consultas profesionales, puede utilizar este formulario',
            'experience-1-b1': 'Gestión de la documentación técnica de las obras desde el pedido hasta la entrega, principalmente fichas técnicas, certificados y manuales.',
            'experience-1-b2': 'Control documental en Autodesk Construction Cloud y solicitud de la documentación pendiente a los proveedores.',
            'experience-1-b3': 'Desarrollo de una aplicación web que vincula cada equipo con su ficha técnica, su certificado y su manual.',
            'experience-1-b4': 'Mantenimiento de la extensión de navegador corporativa y elaboración de calculadoras técnicas para el equipo de ingeniería.',
            'experience-2-b1': 'Implantación de un plan de mantenimiento basado en condición en una línea de maquinaria rotativa, con medición de vibraciones, termografía y análisis de lubricantes, y reducción de las paradas no programadas.',
            'experience-2-b2': 'Diagnóstico y reparación de averías mecánicas y eléctricas, como fallos de sensores, desalineaciones y desgaste de componentes.',
            'experience-2-b3': 'Ejecución del mantenimiento preventivo programado conforme a los procedimientos y las listas de comprobación de seguridad.',
            'experience-2-b4': 'Participación en un proyecto de mejora continua para aumentar la disponibilidad de los equipos y elaboración de informes con propuestas de mejora en seguridad.',
            'experience-3-b1': 'Mantenimiento preventivo y correctivo de una línea de lavado industrial con túneles de lavado, robots de manipulación y transportadores de banda y rodillos.',
            'experience-3-b2': 'Diagnóstico y reparación de averías en motores, reductores, sensores inductivos y fotoeléctricos y sistemas de control.',
            'experience-3-b3': 'Elaboración de los procedimientos de mantenimiento de los transportadores, desde el tensado de cadenas y la alineación de bandas hasta la lubricación automatizada.',
            'experience-3-b4': 'Participación en el análisis de causa raíz de los fallos y cumplimiento de la normativa de prevención de riesgos laborales y de seguridad alimentaria.',
            'experience-4-b1': 'Diseño de componentes mecánicos para sistemas hidráulicos con SolidWorks e Inventor.',
            'experience-4-b2': 'Verificación mediante elementos finitos de la resistencia de soportes y estructuras metálicas.',
            'experience-4-b3': 'Docencia en mecánica y resistencia de materiales y elaboración de informes técnicos para equipos multidisciplinares.',
            'skills-1-title': 'Mantenimiento',
            'skills-1-skill-1': 'Preventivo',
            'skills-1-skill-2': 'Correctivo',
            'skills-1-skill-3': 'Predictivo',
            'skills-1-skill-9': 'Causa raíz',
            'skills-1-skill-10': 'GMAO',
            'skills-2-title': 'Diseño',
            'skills-2-skill-4': 'Elementos finitos',
            'skills-3-title': 'Datos',
            'skills-4-title': 'Programación y automatización',
            'skills-4-skill-5': 'Programación asistida por IA',
            'skills-4-skill-8': 'Asistentes de IA',
            'skills-5-title': 'Documentación',
            'skills-6-title': 'Idiomas',
            'skills-6-skill-1': 'Español nativo',
            'skills-6-skill-2': 'Inglés B2 con certificado EF SET',
            'cert-1-name': 'Mantenimiento de Centros de Proceso de Datos',
            'cert-1-org': '08/2025',
            'cert-1-description': 'Fundae',
            'cert-2-name': 'Certificado de inglés B2',
            'cert-2-org': '09/2024',
            'cert-2-description': 'EF SET',
            'cert-3-name': 'Data Visualization',
            'cert-3-org': '07/2024',
            'cert-3-description': 'freeCodeCamp',
            'cert-4-name': 'Front End Development Libraries',
            'cert-4-org': '07/2024',
            'cert-4-description': 'freeCodeCamp',
            'cert-5-name': 'Impresión y diseño de modelos 3D',
            'cert-5-org': '07/2024',
            'cert-5-description': 'Bilib',
            'cert-6-name': 'JavaScript Algorithms and Data Structures',
            'cert-6-org': '06/2024',
            'cert-6-description': 'freeCodeCamp',
            'cert-7-name': 'Desarrollo de Apps Móviles',
            'cert-7-org': '06/2024',
            'cert-7-description': 'Google',
            'cert-8-name': 'Responsive Web Design',
            'cert-8-org': '05/2024',
            'cert-8-description': 'freeCodeCamp',
            'cert-9-name': 'Fundamentos profesionales de IA generativa',
            'cert-9-org': '01/2024',
            'cert-9-description': 'Microsoft',
            'cert-10-name': 'Fundamentos de la gestión de proyectos: Equipos',
            'cert-10-org': '01/2024',
            'cert-10-description': 'LinkedIn',
            'nav-about': 'Perfil',
            'nav-education': 'Formación',
            'education-title': 'Formación',
            'experience-title': 'Experiencia Laboral',
            'skills-title': 'Habilidades',
            'skills-subtitle': 'Herramientas y metodologías',
            'certs-subtitle': 'Formación complementaria',
            'carousel-1': 'Diseño mecánico',
            'carousel-2': 'Documentación técnica',
            'carousel-3': 'Mantenimiento industrial',
            'carousel-4': 'Elementos finitos',
            'pr-title': 'Proyectos de programación',
            'pr-sub': 'Prácticas de los certificados de freeCodeCamp, publicadas en CodePen',
            'pr-viz': 'Visualización de datos con D3.js',
            'pr-bar-t': 'Gráfico de barras',
            'pr-bar-d': 'PIB de Estados Unidos',
            'pr-sca-t': 'Gráfico de dispersión',
            'pr-sca-d': 'Tiempos de ascenso al Alpe d’Huez',
            'pr-hea-t': 'Mapa de calor',
            'pr-hea-d': 'Temperatura global por mes',
            'pr-cho-t': 'Mapa coroplético',
            'pr-cho-d': 'Nivel educativo por condado en Estados Unidos',
            'pr-tre-t': 'Diagrama de árbol',
            'pr-tre-d': 'Películas más taquilleras por género'
        },
        en: {
            'nav-home': 'Home', 'nav-experience': 'Experience', 'nav-skills': 'Skills', 'nav-linkedin': 'Activity', 'nav-contact': 'Contact', 'hero-name': 'Carlos Lamas', 'hero-title': 'Mechanical Engineer', 'hero-cta-secondary': 'Download CV',
            'about-stat-3-number': '2', 'about-stat-3-label': 'Languages',
            'about-stat-4-number': '15+', 'about-stat-4-label': 'Technical Skills', 'education-1-degree': 'Master\'s Degree in Maintenance Engineering',
            'certs-title': 'Courses & Certifications',
            'linkedin-title': 'Recent Publications', 'linkedin-subtitle': 'My activity and shared knowledge on LinkedIn',
            'contact-title': 'Contact', 'contact-name': 'Name', 'contact-email': 'Email', 'contact-subject': 'Subject', 'contact-message': 'Message', 'contact-send': 'Send Message',
            'contact-info-1-title': 'Email', 'contact-info-1-text': 'lamascpo@gmail.com', 'contact-info-2-title': 'Location', 'contact-info-3-title': 'LinkedIn', 'contact-info-3-text': 'Carlos Lamas', 'contact-info-4-title': 'Phone', 'contact-info-4-text': '+34 672 867 117', 'footer-copyright': '© 2026 Carlos Lamas. All rights reserved.',
            // Contenido 2026: experiencia, proyectos, formación y habilidades
            'hero-cta-primary': 'View projects',
            'hero-description': 'Mechanical engineer with a Master\'s Degree in Maintenance Engineering from UPV. Experience in plant maintenance and technical office work, and development of applications for managing project documentation.',
            'about-intro-title': 'Mechanical engineer in Valencia',
            'about-text-1': 'Experience in plant maintenance, with industrial washing lines and rotating machinery, and in technical office work within the fire protection sector. Earlier work in mechanical component design and teaching at the University of Holguín, in Cuba.',
            'about-text-2': 'Development of in-house applications for managing project documentation and supporting the engineering team. Interest in maintenance roles with a strong focus on digitalisation and data analysis.',
            'about-stat-1-number': '10',
            'about-stat-1-label': 'Courses and certifications',
            'about-stat-2-number': '4',
            'about-stat-2-label': 'Digital projects',
            'experience-1-date': '06/2026 – present',
            'experience-1-title': 'Technical Office Engineer',
            'experience-1-company': 'Fire protection company',
            'experience-2-date': '03/2025 – 05/2026',
            'experience-2-title': 'Technical Engineer',
            'experience-2-company': 'Bombas Borja, Paterna',
            'experience-3-date': '10/2023 – 02/2025',
            'experience-3-title': 'Maintenance Technician',
            'experience-3-company': 'Logifruit, Ribarroja',
            'experience-4-date': '12/2022 – 09/2023',
            'experience-4-title': 'Project Engineer and Lecturer',
            'experience-4-company': 'Héroes del 26 de Julio Mechanical Company and University of Holguín, Cuba',
            'nav-projects': 'Projects',
            'projects-title': 'Projects',
            'projects-subtitle': 'Applications developed in professional and academic settings',
            'pj1-kicker': 'Master\'s thesis · 2026',
            'pj1-title': 'AGD-TP, technical document management',
            'pj-problem': 'What it is for',
            'pj-solution': 'How it works',
            'pj1-problem': 'Collection and control of the datasheet, certificate and manual for every item in a fire protection system, a slow task when done by hand and one where documents are easily missed.',
            'pj1-solution': 'Reading of orders, retrieval of the documents for each item and alerts for missing or expired documentation. Review of doubtful cases by the engineer. Written in Python with custom rules and a Naive Bayes classifier.',
            'pj1-m1': '98.7%',
            'pj1-m1l': 'accuracy in the linked documents',
            'pj1-m2': '45 → 6.5 min',
            'pj1-m2l': 'to process an order',
            'pj-equipo': 'Equipment',
            'pj-ficha': 'Datasheet',
            'pj-cert': 'Certificate',
            'pj-manual': 'Manual',
            'pj-ok': 'Valid',
            'pj-falta': 'Missing',
            'pj2-status': 'Published',
            'pj2-title': 'Corporate browser extension',
            'pj2-text': 'New tab page with internal notices, industry news and the technical team\'s tools. Notices published from SharePoint. Available in the Chrome Web Store.',
            'pj3-status': 'In development',
            'pj3-title': 'Internal AI assistant',
            'pj3-text': 'Assistant for technical queries based on the company\'s documentation.',
            'pj4-status': '2026',
            'pj4-title': 'Technical calculators',
            'pj4-text': 'Calculations and reference tables for office and site, covering fire detection, electrical engineering and connectors.',
            'tag-ml': 'Machine learning',
            'tag-web': 'Web application',
            'tag-pdf': 'PDF parsing',
            'tag-ext': 'Chrome extension',
            'tag-gen': 'Generative AI',
            'tag-km': 'Knowledge management',
            'education-1-year': '09/2025 – 12/2026',
            'education-1-institution': 'Universitat Politècnica de València',
            'education-1-description': 'Asset reliability, predictive maintenance, diagnostics of rotating machinery and the economics of maintenance plans. Master\'s thesis on AGD-TP.',
            'education-2-year': '09/2017 – 07/2022',
            'education-2-degree': 'Mechanical Engineering',
            'education-2-institution': 'University of Holguín, Cuba',
            'education-2-description': 'Mechanical design, thermodynamics, fluids, manufacturing processes and automation. Participation in renewable energy and energy efficiency projects.',
            'edu-done': 'Completed',
            'edu-h1': 'Predictive maintenance',
            'edu-h2': 'Asset reliability',
            'edu-h3': 'University degree',
            'edu-h4': 'Mechanical design',
            'contact-info-2-text': '46920 Mislata, Valencia',
            'footer-text': 'Thank you for visiting. For any professional enquiry, please use the contact form.',
            'hero-greeting': 'Professional portfolio',
            'about-title': 'Professional Profile',
            'about-subtitle': 'Background and specialisation',
            'experience-subtitle': 'Career history',
            'education-subtitle': 'Academic background',
            'contact-subtitle': 'For job offers or professional enquiries, please use this form',
            'experience-1-b1': 'Management of the technical documentation of each project from purchase order to handover, mainly datasheets, certificates and manuals.',
            'experience-1-b2': 'Document control in Autodesk Construction Cloud and requests to suppliers for outstanding documents.',
            'experience-1-b3': 'Development of a web application that links each item of equipment to its datasheet, certificate and manual.',
            'experience-1-b4': 'Maintenance of the corporate browser extension and preparation of technical calculators for the engineering team.',
            'experience-2-b1': 'Implementation of a condition-based maintenance plan on a rotating machinery line, with vibration measurement, thermography and lubricant analysis, and a reduction in unplanned downtime.',
            'experience-2-b2': 'Diagnosis and repair of mechanical and electrical faults, such as sensor failures, misalignment and component wear.',
            'experience-2-b3': 'Scheduled preventive maintenance in line with procedures and safety checklists.',
            'experience-2-b4': 'Participation in a continuous improvement project to increase equipment availability, and preparation of reports with safety improvement proposals.',
            'experience-3-b1': 'Preventive and corrective maintenance of an industrial washing line with washing tunnels, handling robots, and belt and roller conveyors.',
            'experience-3-b2': 'Diagnosis and repair of faults in motors, gearboxes, inductive and photoelectric sensors, and control systems.',
            'experience-3-b3': 'Preparation of the maintenance procedures for the conveyors, from chain tensioning and belt alignment to automated lubrication.',
            'experience-3-b4': 'Participation in root cause analysis of failures and compliance with occupational health and safety and food safety regulations.',
            'experience-4-b1': 'Design of mechanical components for hydraulic systems with SolidWorks and Inventor.',
            'experience-4-b2': 'Finite element verification of the strength of supports and metal structures.',
            'experience-4-b3': 'Teaching of mechanics and strength of materials, and preparation of technical reports for multidisciplinary teams.',
            'skills-1-title': 'Maintenance',
            'skills-1-skill-1': 'Preventive',
            'skills-1-skill-2': 'Corrective',
            'skills-1-skill-3': 'Predictive',
            'skills-1-skill-9': 'Root cause analysis',
            'skills-1-skill-10': 'CMMS',
            'skills-2-title': 'Design',
            'skills-2-skill-4': 'Finite elements',
            'skills-3-title': 'Data',
            'skills-4-title': 'Programming and automation',
            'skills-4-skill-5': 'AI-assisted programming',
            'skills-4-skill-8': 'AI assistants',
            'skills-5-title': 'Documentation',
            'skills-6-title': 'Languages',
            'skills-6-skill-1': 'Native Spanish',
            'skills-6-skill-2': 'B2 English, EF SET certificate',
            'cert-1-name': 'Data Centre Maintenance',
            'cert-1-org': '08/2025',
            'cert-1-description': 'Fundae',
            'cert-2-name': 'B2 English Certificate',
            'cert-2-org': '09/2024',
            'cert-2-description': 'EF SET',
            'cert-3-name': 'Data Visualization',
            'cert-3-org': '07/2024',
            'cert-3-description': 'freeCodeCamp',
            'cert-4-name': 'Front End Development Libraries',
            'cert-4-org': '07/2024',
            'cert-4-description': 'freeCodeCamp',
            'cert-5-name': '3D Model Printing and Design',
            'cert-5-org': '07/2024',
            'cert-5-description': 'Bilib',
            'cert-6-name': 'JavaScript Algorithms and Data Structures',
            'cert-6-org': '06/2024',
            'cert-6-description': 'freeCodeCamp',
            'cert-7-name': 'Mobile App Development',
            'cert-7-org': '06/2024',
            'cert-7-description': 'Google',
            'cert-8-name': 'Responsive Web Design',
            'cert-8-org': '05/2024',
            'cert-8-description': 'freeCodeCamp',
            'cert-9-name': 'Career Essentials in Generative AI',
            'cert-9-org': '01/2024',
            'cert-9-description': 'Microsoft',
            'cert-10-name': 'Project Management Foundations: Teams',
            'cert-10-org': '01/2024',
            'cert-10-description': 'LinkedIn',
            'nav-about': 'Profile',
            'nav-education': 'Education',
            'education-title': 'Education',
            'experience-title': 'Work Experience',
            'skills-title': 'Skills',
            'skills-subtitle': 'Tools and methods',
            'certs-subtitle': 'Further training',
            'carousel-1': 'Mechanical design',
            'carousel-2': 'Technical documentation',
            'carousel-3': 'Industrial maintenance',
            'carousel-4': 'Finite elements',
            'pr-title': 'Programming projects',
            'pr-sub': 'Projects from the freeCodeCamp certificates, published on CodePen',
            'pr-viz': 'Data visualisation with D3.js',
            'pr-bar-t': 'Bar chart',
            'pr-bar-d': 'United States GDP',
            'pr-sca-t': 'Scatterplot',
            'pr-sca-d': 'Ascent times up Alpe d’Huez',
            'pr-hea-t': 'Heat map',
            'pr-hea-d': 'Global temperature by month',
            'pr-cho-t': 'Choropleth map',
            'pr-cho-d': 'Education level by county in the United States',
            'pr-tre-t': 'Treemap',
            'pr-tre-d': 'Highest grossing films by genre'
        }
    };
}

// ============================================
// EFECTO DE MÁQUINA DE ESCRIBIR
// ============================================
function initTypingEffect() {
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (!heroSubtitle) return;

    const allTexts = {
        es: ['Ingeniero Mecánico', 'Mantenimiento industrial', 'Oficina técnica', 'Digitalización industrial'],
        en: ['Mechanical Engineer', 'Industrial maintenance', 'Technical office', 'Industrial digitalisation']
    };
    const getTexts = () => allTexts[localStorage.getItem('language')] || allTexts.es;

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentText = getTexts()[textIndex];

        if (isDeleting) {
            heroSubtitle.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            heroSubtitle.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % getTexts().length;
            typeSpeed = 500;
        }

        setTimeout(typeEffect, typeSpeed);
    }

    typeEffect();
}

// ============================================
// BARRAS DE PROGRESO DE HABILIDADES
// ============================================
function initProgressBars() {
    const skillBars = document.querySelectorAll('.skill-progress');

    skillBars.forEach(bar => {
        const level = bar.getAttribute('data-level') || 80;
        bar.style.width = '0%';
    });
}

// ============================================
// EFECTOS DE PARALAJE
// ============================================
function initParallaxEffects() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-element');

        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}
// ============================================
// CARRUSEL DE LA SECCIÓN ABOUT
// ============================================
function initAboutCarousel() {
    const carousel = document.querySelector('.about-carousel');
    if (!carousel) return;

    const container = carousel.querySelector('.carousel-container');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-control.prev');
    const nextBtn = carousel.querySelector('.carousel-control.next');
    const indicators = carousel.querySelectorAll('.indicator');

    let currentIndex = 0;
    let autoplayInterval;

    function updateCarousel() {
        // Mover contenedor
        container.style.transform = `translateX(-${currentIndex * 100}%)`;

        // Actualizar estados activos
        slides.forEach((slide, index) => {
            slide.classList.toggle('active', index === currentIndex);
        });

        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % slides.length;
        updateCarousel();
    }

    function prevSlide() {
        currentIndex = (currentIndex - 1 + slides.length) % slides.length;
        updateCarousel();
    }

    function startAutoplay() {
        stopAutoplay();
        autoplayInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoplay() {
        if (autoplayInterval) clearInterval(autoplayInterval);
    }

    // Eventos de controles
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            startAutoplay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            startAutoplay();
        });
    }

    // Eventos de indicadores
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentIndex = index;
            updateCarousel();
            startAutoplay();
        });
    });

    // Pausar al pasar el ratón
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);

    // Soporte para gestos táctiles
    let touchStartX = 0;
    let touchEndX = 0;

    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoplay();
    }, { passive: true });

    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startAutoplay();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
            nextSlide();
        } else if (touchEndX > touchStartX + threshold) {
            prevSlide();
        }
    }

    // Inicializar
    updateCarousel();
    startAutoplay();
}

// ============================================
// SCROLL PROGRESS BAR
// ============================================
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    const progressBarFill = document.querySelector('.scroll-progress-bar');
    const scrollProgress = document.querySelector('.scroll-progress');

    function updateProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        if (progressBarFill) {
            progressBarFill.style.width = scrollPercent + '%';
        }

        if (scrollProgress) {
            if (scrollTop > 100) {
                scrollProgress.classList.add('visible');
            } else {
                scrollProgress.classList.remove('visible');
            }
        }
    }

    window.addEventListener('scroll', updateProgress);
    updateProgress();
}

function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);

    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }
}

// ============================================
// SISTEMA DE PARTÍCULAS MEJORADO
// ============================================
function initParticleSystem() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: 0, y: 0 };
    let isActive = true;

    // Redimensionar canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    // Clase Partícula mejorada
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.8;
            this.vy = (Math.random() - 0.5) * 0.8;
            this.radius = Math.random() * 3 + 1;
            this.opacity = Math.random() * 0.6 + 0.2;
            this.baseOpacity = this.opacity;
            this.color = this.getRandomColor();
            this.pulseSpeed = Math.random() * 0.02 + 0.01;
            this.pulsePhase = Math.random() * Math.PI * 2;
        }

        getRandomColor() {
            const colors = [
                'rgba(0, 87, 183,',  // primary-500
                'rgba(59, 130, 246,', // primary-500 dark
                'rgba(0, 168, 232,',  // accent
                'rgba(16, 185, 129,', // success
            ];
            return colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Efecto de pulsación
            this.pulsePhase += this.pulseSpeed;
            this.opacity = this.baseOpacity + Math.sin(this.pulsePhase) * 0.3;

            // Rebotar en los bordes con elasticidad
            if (this.x < 0 || this.x > canvas.width) {
                this.vx *= -0.8;
                this.x = Math.max(0, Math.min(canvas.width, this.x));
            }
            if (this.y < 0 || this.y > canvas.height) {
                this.vy *= -0.8;
                this.y = Math.max(0, Math.min(canvas.height, this.y));
            }
        }

        draw() {
            // Partícula principal
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color + this.opacity + ')';
            ctx.fill();

            // Glow effect
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius + 2, 0, Math.PI * 2);
            ctx.fillStyle = this.color + (this.opacity * 0.3) + ')';
            ctx.fill();
        }

        connect(other) {
            const dx = this.x - other.x;
            const dy = this.y - other.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                const opacity = (120 - distance) / 120;
                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                ctx.lineTo(other.x, other.y);
                ctx.strokeStyle = this.color + (opacity * 0.4) + ')';
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }

        interactWithMouse() {
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 100;

            if (distance < maxDistance) {
                const force = (maxDistance - distance) / maxDistance;
                const angle = Math.atan2(dy, dx);

                this.vx += Math.cos(angle) * force * 0.05;
                this.vy += Math.sin(angle) * force * 0.05;

                // Efecto de repulsión cuando se acerca mucho
                if (distance < 30) {
                    this.vx -= Math.cos(angle) * force * 0.1;
                    this.vy -= Math.sin(angle) * force * 0.1;
                }
            }
        }
    }

    // Crear partículas
    function createParticles() {
        const particleCount = Math.min(80, Math.floor(canvas.width * canvas.height / 8000));
        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    // Animación optimizada
    let lastTime = 0;
    function animate(currentTime) {
        if (!isActive) return;

        const deltaTime = currentTime - lastTime;
        if (deltaTime < 16) { // ~60fps
            requestAnimationFrame(animate);
            return;
        }
        lastTime = currentTime;

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Actualizar y dibujar partículas
        particles.forEach(particle => {
            particle.interactWithMouse();
            particle.update();
            particle.draw();
        });

        // Dibujar conexiones
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                particles[i].connect(particles[j]);
            }
        }

        requestAnimationFrame(animate);
    }

    // Eventos
    window.addEventListener('resize', () => {
        resizeCanvas();
        createParticles();
    });

    canvas.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    // Pausar/partículas cuando la página no está visible
    document.addEventListener('visibilitychange', () => {
        isActive = !document.hidden;
        if (isActive) {
            requestAnimationFrame(animate);
        }
    });

    // Inicializar
    resizeCanvas();
    createParticles();
    requestAnimationFrame(animate);
}

// ============================================
// TOAST NOTIFICATIONS
// ============================================
function initToastNotifications() {
    window.showToast = function (message, type = 'info', duration = 5000) {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        toast.innerHTML = `
            <div class="toast-header">
                <div class="toast-title">
                    <i class="toast-icon ${icons[type]}"></i>
                    <span>${type.charAt(0).toUpperCase() + type.slice(1)}</span>
                </div>
                <button class="toast-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="toast-message">${message}</div>
            <div class="toast-progress"></div>
        `;

        container.appendChild(toast);

        // Mostrar toast
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        // Auto remover
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }, duration);

        return toast;
    };
}

// ============================================
// COPY TO CLIPBOARD
// ============================================
function initCopyToClipboard() {
    // Definir función global para llamadas inline como la del HTML
    window.copyToClipboard = async function (text) {
        if (!text) return;
        try {
            await navigator.clipboard.writeText(text);
            if (window.showToast) {
                window.showToast('Copiado al portapapeles', 'success');
            }
            return true;
        } catch (err) {
            console.error('Error al copiar: ', err);
            if (window.showToast) {
                window.showToast('Error al copiar al portapapeles', 'error');
            }
            return false;
        }
    };

    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', async () => {
            const textToCopy = btn.getAttribute('data-copy');
            if (!textToCopy) return;

            try {
                await navigator.clipboard.writeText(textToCopy);

                // Mostrar feedback visual
                btn.classList.add('micro-bounce');
                const originalIcon = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i>';
                btn.style.color = 'var(--success)';

                setTimeout(() => {
                    btn.classList.remove('micro-bounce');
                    btn.innerHTML = originalIcon;
                    btn.style.color = '';
                }, 1000);

                if (window.showToast) {
                    window.showToast('Copiado al portapapeles', 'success');
                }
            } catch (err) {
                console.error('Error al copiar: ', err);
                if (window.showToast) {
                    window.showToast('Error al copiar al portapapeles', 'error');
                }
            }
        });
    });
}

// ============================================
// FORMULARIO DE CONTACTO AVANZADO
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const submitBtn = form.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Validar formulario
        if (!validateForm(form)) {
            if (window.showToast) {
                window.showToast('Por favor, completa todos los campos correctamente', 'error');
            }
            return;
        }

        // Mostrar estado de carga
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Enviar datos
        try {
            const response = await fetch(form.action, {
                method: form.method,
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                if (window.showToast) {
                    window.showToast('¡Mensaje enviado correctamente! Te contactaré pronto.', 'success');
                }
                form.reset();
                clearErrors(form);
            } else {
                const data = await response.json();
                if (Object.hasOwn(data, 'errors')) {
                    const errorMsg = data["errors"].map(error => error["message"]).join(", ");
                    throw new Error(errorMsg);
                } else {
                    throw new Error('Error al enviar el formulario');
                }
            }

        } catch (error) {
            console.error('Error al enviar formulario:', error);
            if (window.showToast) {
                window.showToast('Error al enviar el mensaje. Inténtalo de nuevo.', 'error');
            }
        } finally {
            // Restaurar botón
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });

    // Validación en tiempo real
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
}

function validateForm(form) {
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldGroup = field.closest('.form-group');

    // Limpiar errores previos
    clearFieldError(field);

    let isValid = true;
    let errorMessage = '';

    // Validaciones específicas
    if (field.hasAttribute('required') && !value) {
        errorMessage = 'Este campo es obligatorio';
        isValid = false;
    } else if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            errorMessage = 'Por favor, introduce un email válido';
            isValid = false;
        }
    } else if (field.type === 'text' && value.length < 2) {
        errorMessage = 'El nombre debe tener al menos 2 caracteres';
        isValid = false;
    } else if (field.tagName === 'TEXTAREA' && value.length < 10) {
        errorMessage = 'El mensaje debe tener al menos 10 caracteres';
        isValid = false;
    }

    if (!isValid) {
        showFieldError(fieldGroup, errorMessage);
    }

    return isValid;
}
// ============================================
// EFECTO MAGNÉTICO (PREMIUM UI)
// ============================================
function initMagneticEffect() {
    const magneticElements = document.querySelectorAll('.btn, .nav-link, .social-link, .lang-btn, .theme-toggle');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', function (e) {
            const pos = this.getBoundingClientRect();
            const x = e.clientX - pos.left - pos.width / 2;
            const y = e.clientY - pos.top - pos.height / 2;

            this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        el.addEventListener('mouseleave', function (e) {
            this.style.transform = 'translate(0, 0)';
        });
    });
}

// ============================================
// EFECTO SPOTLIGHT DINÁMICO
// ============================================
function initSpotlight() {
    window.addEventListener('mousemove', e => {
        document.body.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.body.style.setProperty('--mouse-y', `${e.clientY}px`);
    });
}

// ============================================
// SCROLL SPY (NAVEGACIÓN ACTIVA)
// ============================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-20% 0px -20% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

function showFieldError(fieldGroup, message) {
    fieldGroup.classList.add('error');
    const errorElement = fieldGroup.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function clearFieldError(field) {
    const fieldGroup = field.closest('.form-group');
    fieldGroup.classList.remove('error');
    const errorElement = fieldGroup.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = '';
    }
}

function clearErrors(form) {
    const errorGroups = form.querySelectorAll('.form-group.error');
    errorGroups.forEach(group => {
        group.classList.remove('error');
        const errorElement = group.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
        }
    });
}

// La función anterior simulateFormSubmission ha sido reemplazada por lógica fetch real en initContactForm.

// ============================================
// SCROLL TO TOP
// ============================================
function initScrollToTop() {
    const scrollBtn = document.getElementById('scrollToTop');
    if (!scrollBtn) return;

    function toggleScrollButton() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    window.addEventListener('scroll', toggleScrollButton);
    toggleScrollButton();
}

// ============================================
// PWA FEATURES
// ============================================
function initPWAFeatures() {
    // Install prompt
    let deferredPrompt;
    const installButton = document.getElementById('installApp');

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;

        if (installButton) {
            installButton.style.display = 'block';
            installButton.addEventListener('click', () => {
                deferredPrompt.prompt();
                deferredPrompt.userChoice.then((choiceResult) => {
                    if (choiceResult.outcome === 'accepted') {
                        console.log('User accepted the install prompt');
                    }
                    deferredPrompt = null;
                    installButton.style.display = 'none';
                });
            });
        }
    });

    // Share API
    const shareButton = document.getElementById('shareProfile');
    if (shareButton) {
        shareButton.addEventListener('click', async () => {
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: 'Carlos Lamas - Ingeniero Mecánico',
                        text: 'Echa un vistazo al portafolio de Carlos Lamas',
                        url: window.location.href
                    });
                } catch (err) {
                    console.log('Error sharing:', err);
                }
            } else {
                // Fallback: copiar URL
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    if (window.showToast) {
                        window.showToast('URL copiada al portapapeles', 'success');
                    }
                } catch (err) {
                    console.log('Error copying URL:', err);
                }
            }
        });
    }
}

// ============================================
// ACCESSIBILITY FEATURES
// ============================================
function initAccessibilityFeatures() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#home';
    skipLink.textContent = 'Saltar al contenido principal';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: var(--primary-500);
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 4px;
        z-index: 10001;
        transition: top 0.3s;
    `;

    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Announce page changes to screen readers
    const announcer = document.createElement('div');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    announcer.style.cssText = `
        position: absolute;
        left: -10000px;
        width: 1px;
        height: 1px;
        overflow: hidden;
    `;
    document.body.appendChild(announcer);

    window.announceToScreenReader = function (message) {
        announcer.textContent = message;
    };
}

// ============================================
// KEYBOARD SHORTCUTS
// ============================================
function initKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Solo activar si no estamos en un input/textarea
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.contentEditable === 'true') {
            return;
        }

        switch (true) {
            case (e.ctrlKey || e.metaKey) && e.key === 'd':
                e.preventDefault();
                toggleTheme();
                if (window.announceToScreenReader) {
                    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                    window.announceToScreenReader(isDark ? 'Modo claro activado' : 'Modo oscuro activado');
                }
                break;

            case (e.ctrlKey || e.metaKey) && e.key === 'l':
                e.preventDefault();
                const currentLang = localStorage.getItem('language') || 'es';
                const newLang = currentLang === 'es' ? 'en' : 'es';
                setLanguage(newLang);
                if (window.announceToScreenReader) {
                    window.announceToScreenReader(newLang === 'es' ? 'Idioma cambiado a español' : 'Language changed to English');
                }
                break;

            case e.key === 'Escape':
                const navLinks = document.querySelector('.nav-links');
                if (navLinks && navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    const mobileToggle = document.querySelector('.mobile-menu-toggle');
                    if (mobileToggle) {
                        mobileToggle.focus();
                    }
                }
                break;

            case e.key === 'Home':
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                break;

            case e.key === 'End':
                e.preventDefault();
                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                break;

            case (e.ctrlKey || e.metaKey) && e.key === 's':
                e.preventDefault();
                window.print();
                break;
        }
    });
}

// ============================================
/* NOTAS PARA EL DESARROLLO:

Este archivo JavaScript incluye funcionalidades avanzadas:

1. PRELOADER: Pantalla de carga animada con progreso
2. SCROLL PROGRESS: Barra de progreso al hacer scroll
3. PARTICLES: Sistema de partículas interactivo con mouse
4. TOAST NOTIFICATIONS: Notificaciones de estado
5. COPY TO CLIPBOARD: Funcionalidad de copiar
6. FORM VALIDATION: Validación avanzada de formularios
7. PWA FEATURES: Características de Progressive Web App
8. ACCESSIBILITY: Mejoras de accesibilidad
9. KEYBOARD SHORTCUTS: Atajos de teclado
10. SCROLL TO TOP: Botón de scroll al inicio

Para usar la funcionalidad de partículas en producción:
- Reemplaza el canvas con una implementación más robusta
- Considera usar una librería como particles.js para mejor rendimiento
- Optimiza el número de partículas según el dispositivo

Para el formulario de contacto:
- Integra con un servicio real (EmailJS, Formspree, etc.)
- Implementa validación del lado del servidor
- Añade spam protection (reCAPTCHA)

Para PWA:
- Crea un service worker real
- Implementa cache strategies
- Añade offline functionality
*/