document.addEventListener('DOMContentLoaded', () => {
    /* ================= 1. HEADER STICKY & NAVEGACIÓN MÓVIL ================= */
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Resaltar enlace activo según sección visible
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 160;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach((link) => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = menuToggle.querySelector('i');
        icon.className = navMenu.classList.contains('open')
            ? 'ri-close-line'
            : 'ri-menu-4-line';
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            menuToggle.querySelector('i').className = 'ri-menu-4-line';
        });
    });

    /* ================= 2. FILTRADO DE GALERÍA ================= */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');

            const category = btn.getAttribute('data-filter');

            galleryItems.forEach((item) => {
                const itemCat = item.getAttribute('data-category');
                if (category === 'all' || category === itemCat) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    /* ================= 3. LIGHTBOX DE PROYECTOS ================= */
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const lightboxClose = document.getElementById('lightbox-close');
    const zoomButtons = document.querySelectorAll('.gallery-zoom');

    zoomButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.gallery-item');
            const img = card.querySelector('img');

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxTitle.textContent = btn.getAttribute('data-title');
            lightboxDesc.textContent = btn.getAttribute('data-desc');

            lightbox.classList.add('open');
            lightbox.setAttribute('aria-hidden', 'false');
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden', 'true');
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('open')) {
            closeLightbox();
        }
    });

    /* ================= 4. CALCULADORA DE COTIZACIÓN EN VIVO ================= */
    const serviceSelect = document.getElementById('q-service');
    const spaceSelect = document.getElementById('q-space');
    const areaSlider = document.getElementById('q-area');
    const areaValue = document.getElementById('area-value');
    const estimateDisplay = document.getElementById('estimate-display');
    const estimateDetail = document.getElementById('estimate-detail');
    const quoteForm = document.getElementById('quote-form');
    const quoteFeedback = document.getElementById('quote-feedback');

    const ratesPerSqm = {
        interiorismo: { min: 900, max: 1350, label: 'diseño de interiores, renders y mobiliario fijo' },
        diseno: { min: 550, max: 850, label: 'proyecto arquitectónico ejecutivo y planos técnicos' },
        construccion: { min: 8500, max: 13500, label: 'ejecución de obra, materiales y supervisión' },
        mantenimiento: { min: 350, max: 600, label: 'diagnóstico y mantenimiento preventivo/correctivo' }
    };

    const spaceMultiplier = {
        residencial: 1.0,
        comercial: 1.18,
        oficina: 1.12,
        terreno: 1.25
    };

    const formatMXN = (num) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN',
            maximumFractionDigits: 0
        }).format(num);
    };

    const updateEstimate = () => {
        const service = serviceSelect.value;
        const space = spaceSelect.value;
        const area = parseInt(areaSlider.value, 10);

        areaValue.textContent = `${area} m²`;

        const base = ratesPerSqm[service];
        const mult = spaceMultiplier[space];

        const minTotal = Math.round((base.min * area * mult) / 500) * 500;
        const maxTotal = Math.round((base.max * area * mult) / 500) * 500;

        estimateDisplay.textContent = `${formatMXN(minTotal)} – ${formatMXN(maxTotal)} MXN`;
        estimateDetail.textContent = `Estimado preliminar para ${area} m² (${base.label}).`;
    };

    serviceSelect.addEventListener('change', updateEstimate);
    spaceSelect.addEventListener('change', updateEstimate);
    areaSlider.addEventListener('input', updateEstimate);
    updateEstimate();

    /* Envío del Formulario de Cotización */
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('q-name').value.trim();
        const phone = document.getElementById('q-phone').value.trim();
        const email = document.getElementById('q-email').value.trim();
        const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
        const spaceText = spaceSelect.options[spaceSelect.selectedIndex].text;
        const area = areaSlider.value;
        const notes = document.getElementById('q-notes').value.trim();
        const estimate = estimateDisplay.textContent;

        const subject = encodeURIComponent(`Cotización Web - ${name} | Arkhé Estudio Arquitectónico`);
        const body = encodeURIComponent(
            `Hola Arq. Paulina M. Huerta,\n\n` +
            `Solicito una cotización a través del sitio web de Arkhé | Estudio Arquitectónico:\n\n` +
            `• Nombre: ${name}\n` +
            `• Teléfono: ${phone}\n` +
            `• Correo: ${email}\n` +
            `• Servicio: ${serviceText}\n` +
            `• Tipo de Inmueble: ${spaceText}\n` +
            `• Superficie Aproximada: ${area} m²\n` +
            `• Estimado Web Referencial: ${estimate}\n` +
            `• Detalles adicionales: ${notes || 'Sin comentarios adicionales'}\n\n` +
            `Quedo atento(a) a su respuesta.`
        );

        quoteFeedback.textContent = `¡Gracias, ${name}! Abriendo tu cliente de correo para enviar la solicitud a arq.phuerta@gmail.com...`;
        window.location.href = `mailto:arq.phuerta@gmail.com?subject=${subject}&body=${body}`;
    });

    /* ================= 5. ANIMACIÓN AL HACER SCROLL (REVEAL) ================= */
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    /* ================= 6. AÑO ACTUAL EN FOOTER ================= */
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});