/**
 * ==========================================================================
 * DH MÁRMOLES — INTERACCIONES VANILLA JS
 * Funcionalidad minimalista, accesible y 100% compatible con CSP estricto
 * (script-src 'self' y style-src 'self' sin estilos ni scripts inline).
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /**
   * Construye una URL de WhatsApp codificada a partir del número configurado en el DOM.
   */
  const buildWhatsAppUrl = (whatsappNumber, message) => {
    const cleanNumber = String(whatsappNumber || '').replace(/\D/g, '');
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  // --------------------------------------------------------------------------
  // 1. HEADER STICKY CON EFECTO BACKDROP AL HACER SCROLL
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');

  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // --------------------------------------------------------------------------
  // 2. MENÚ MÓVIL (Toggle, Scroll Lock, Focus Management & Accesibilidad)
  // --------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  const catalogDropdownItem = document.getElementById('catalogDropdownItem');
  const catalogDropdownBtn = document.getElementById('catalogDropdownBtn');

  const closeCatalogDropdown = () => {
    if (!catalogDropdownItem || !catalogDropdownBtn) return;
    catalogDropdownItem.classList.remove('is-open');
    catalogDropdownBtn.setAttribute('aria-expanded', 'false');
  };

  const openCatalogDropdown = () => {
    if (!catalogDropdownItem || !catalogDropdownBtn) return;
    catalogDropdownItem.classList.add('is-open');
    catalogDropdownBtn.setAttribute('aria-expanded', 'true');
  };

  if (mobileToggle && mainNav) {
    const getMobileFocusableItems = () =>
      Array.from(mainNav.querySelectorAll('a[href], button:not([disabled])')).filter(
        (el) => el.getClientRects().length > 0
      );

    const openMobileMenu = () => {
      mainNav.classList.add('is-active');
      mainNav.scrollTop = 0;
      mobileToggle.classList.add('is-active');
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileToggle.setAttribute('aria-label', 'Cerrar menú');
      if (header) header.classList.add('is-menu-open');
      document.body.classList.add('mobile-menu-open');
    };

    const closeMobileMenu = ({ restoreFocus = false } = {}) => {
      mainNav.classList.remove('is-active');
      mobileToggle.classList.remove('is-active');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.setAttribute('aria-label', 'Abrir menú');
      if (header) header.classList.remove('is-menu-open');
      document.body.classList.remove('mobile-menu-open');
      closeCatalogDropdown();
      if (restoreFocus) {
        mobileToggle.focus();
      }
    };

    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Manejo de foco Tab circular entre botón X y elementos del menú abierto en móvil
    mobileToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Tab' && !e.shiftKey && mainNav.classList.contains('is-active')) {
        const items = getMobileFocusableItems();
        if (items.length > 0) {
          e.preventDefault();
          items[0].focus();
        }
      }
    });

    mainNav.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !mainNav.classList.contains('is-active')) return;
      const items = getMobileFocusableItems();
      if (items.length === 0) return;

      const firstItem = items[0];
      const lastItem = items[items.length - 1];

      if (e.shiftKey && document.activeElement === firstItem) {
        e.preventDefault();
        mobileToggle.focus();
      } else if (!e.shiftKey && document.activeElement === lastItem) {
        e.preventDefault();
        mobileToggle.focus();
      }
    });

    // Cerrar menú móvil al hacer clic en cualquier enlace (incluye subitems y CTA WhatsApp)
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('is-active')) {
          closeMobileMenu();
        }
      });
    });

    // Cerrar menú móvil con tecla Escape y restaurar foco en el botón toggle
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('is-active')) {
        e.preventDefault();
        closeMobileMenu({ restoreFocus: true });
      }
    });

    // Si pasa a ancho de escritorio mientras estaba abierto, restaurar scroll y cerrar
    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > 768 && mainNav.classList.contains('is-active')) {
          closeMobileMenu();
        }
      },
      { passive: true }
    );
  }

  // --------------------------------------------------------------------------
  // 2B. MENÚ DESPLEGABLE DE CATÁLOGOS (Mouse, Teclado & Dispositivos Táctiles)
  // --------------------------------------------------------------------------
  if (catalogDropdownItem && catalogDropdownBtn) {
    const dropdownLinks = Array.from(
      catalogDropdownItem.querySelectorAll('.nav-dropdown-link')
    );
    let openedViaHover = false;

    // Soporte Mouse en escritorio (sincroniza estado aria-expanded y clase .is-open)
    catalogDropdownItem.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && window.innerWidth > 768) {
        if (!catalogDropdownItem.classList.contains('is-open')) {
          openedViaHover = true;
        }
        openCatalogDropdown();
      }
    });

    catalogDropdownItem.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && window.innerWidth > 768) {
        openedViaHover = false;
        closeCatalogDropdown();
      }
    });

    // Soporte Click / Táctil / Teclado (Enter o Space disparan click en <button>)
    catalogDropdownBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = catalogDropdownItem.classList.contains('is-open');
      if (isOpen && openedViaHover && window.innerWidth > 768) {
        // Si se abrió por hover y el usuario hace clic, fijar abierto en lugar de cerrarlo
        openedViaHover = false;
        openCatalogDropdown();
        return;
      }
      openedViaHover = false;
      if (isOpen) {
        closeCatalogDropdown();
      } else {
        openCatalogDropdown();
      }
    });

    // Cerrar al seleccionar una opción del dropdown
    dropdownLinks.forEach((link) => {
      link.addEventListener('click', () => {
        openedViaHover = false;
        closeCatalogDropdown();
      });
    });

    // Navegación accesible por teclado (ArrowDown, ArrowUp, Home, End, Escape)
    catalogDropdownItem.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (catalogDropdownItem.classList.contains('is-open')) {
          e.preventDefault();
          e.stopPropagation();
          closeCatalogDropdown();
          catalogDropdownBtn.focus();
        }
        return;
      }

      if (dropdownLinks.length === 0) return;
      const currentIndex = dropdownLinks.indexOf(document.activeElement);

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!catalogDropdownItem.classList.contains('is-open')) {
          openCatalogDropdown();
        }
        const nextIndex = currentIndex < dropdownLinks.length - 1 ? currentIndex + 1 : 0;
        dropdownLinks[nextIndex].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!catalogDropdownItem.classList.contains('is-open')) {
          openCatalogDropdown();
        }
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : dropdownLinks.length - 1;
        dropdownLinks[prevIndex].focus();
      } else if (e.key === 'Home' && currentIndex !== -1) {
        e.preventDefault();
        dropdownLinks[0].focus();
      } else if (e.key === 'End' && currentIndex !== -1) {
        e.preventDefault();
        dropdownLinks[dropdownLinks.length - 1].focus();
      }
    });

    // Cerrar cuando el foco sale por completo del contenedor del dropdown (Tab)
    catalogDropdownItem.addEventListener('focusout', (e) => {
      if (!catalogDropdownItem.contains(e.relatedTarget)) {
        closeCatalogDropdown();
      }
    });

    // Cerrar al hacer clic o tocar fuera del dropdown
    document.addEventListener('click', (e) => {
      if (!catalogDropdownItem.contains(e.target)) {
        closeCatalogDropdown();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. ACORDEÓN DE PREGUNTAS FRECUENTES (Accesible y Fluido)
  // --------------------------------------------------------------------------
  const accordion = document.getElementById('faqAccordion');

  if (accordion) {
    const faqItems = accordion.querySelectorAll('.faq-item');

    faqItems.forEach((item) => {
      const trigger = item.querySelector('.faq-trigger');
      const panel = item.querySelector('.faq-panel');

      if (!trigger || !panel) return;

      trigger.addEventListener('click', () => {
        const isOpen = trigger.getAttribute('aria-expanded') === 'true';

        // Cierre de los demás ítems para mantener la estética minimalista
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            const otherTrigger = otherItem.querySelector('.faq-trigger');
            const otherPanel = otherItem.querySelector('.faq-panel');
            if (otherTrigger && otherPanel) {
              otherTrigger.setAttribute('aria-expanded', 'false');
              otherPanel.classList.remove('is-open');
              otherPanel.setAttribute('hidden', '');
            }
          }
        });

        // Alternar el ítem actual
        if (isOpen) {
          trigger.setAttribute('aria-expanded', 'false');
          panel.classList.remove('is-open');
          panel.setAttribute('hidden', '');
        } else {
          trigger.setAttribute('aria-expanded', 'true');
          panel.removeAttribute('hidden');
          void panel.offsetHeight;
          panel.classList.add('is-open');
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. SCROLL SUAVE PARA ENLACES DE ANCLA INTERNA
  // --------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"], a[href^="/#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const rawHref = this.getAttribute('href');
      if (!rawHref || rawHref === '#' || rawHref === '/#') return;

      if (rawHref.startsWith('/#') && window.location.pathname !== '/') {
        return;
      }

      const targetId = rawHref.startsWith('/#') ? rawHref.slice(1) : rawHref;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        const prefersReducedMotion =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({
          top: offsetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. FILTROS COMBINABLES DE PILETAS Y BACHAS (Barra editorial: Marca / Tipo / Colocación)
  // --------------------------------------------------------------------------
  const filterSelects = Array.from(document.querySelectorAll('[data-filter-select]'));
  const piletasGrid = document.getElementById('piletasCatalogGrid');

  if (filterSelects.length && piletasGrid) {
    const emptyState = document.getElementById('filterEmptyState');
    const liveStatus = document.getElementById('filterLiveStatus');
    const visibleCountEl = document.getElementById('piletasVisibleCount');
    const resetBtn = document.getElementById('piletasFilterReset');
    const emptyResetBtn = document.getElementById('piletasEmptyReset');
    const cards = Array.from(piletasGrid.querySelectorAll('.product-card'));

    const activeFilters = {
      brand: 'all',
      category: 'all',
      installation: 'all'
    };

    const syncFilterSelects = () => {
      filterSelects.forEach((selectEl) => {
        const group = selectEl.getAttribute('data-filter-select') || 'brand';
        const val = activeFilters[group] || 'all';
        selectEl.value = val;
        const fieldWrap = selectEl.closest('[data-filter-field]');
        if (fieldWrap) {
          fieldWrap.classList.toggle('is-active', val !== 'all');
        }
      });
    };

    const applyFilters = () => {
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardBrand = card.getAttribute('data-brand') || '';
        const cardCategory = card.getAttribute('data-category') || '';
        const cardInstallations = (card.getAttribute('data-installation') || '')
          .split(',')
          .filter(Boolean);

        const matchBrand = activeFilters.brand === 'all' || cardBrand === activeFilters.brand;
        const matchCategory =
          activeFilters.category === 'all' || cardCategory === activeFilters.category;
        const matchInstallation =
          activeFilters.installation === 'all' ||
          cardInstallations.includes(activeFilters.installation);

        const isMatch = matchBrand && matchCategory && matchInstallation;
        card.classList.remove('is-filter-fading');
        card.classList.toggle('is-filter-hidden', !isMatch);
        if (isMatch) visibleCount += 1;
      });

      const hasActiveFilter =
        activeFilters.brand !== 'all' ||
        activeFilters.category !== 'all' ||
        activeFilters.installation !== 'all';

      if (emptyState) {
        emptyState.hidden = visibleCount > 0;
      }

      if (visibleCountEl) {
        visibleCountEl.textContent = `${visibleCount} ${visibleCount === 1 ? 'modelo' : 'modelos'}`;
      }

      if (resetBtn) {
        resetBtn.disabled = !hasActiveFilter;
      }

      if (liveStatus) {
        liveStatus.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? 'modelo' : 'modelos'}.`;
      }
    };

    const resetAllFilters = () => {
      activeFilters.brand = 'all';
      activeFilters.category = 'all';
      activeFilters.installation = 'all';
      syncFilterSelects();
      applyFilters();
    };

    filterSelects.forEach((selectEl) => {
      selectEl.addEventListener('change', () => {
        const group = selectEl.getAttribute('data-filter-select') || 'brand';
        activeFilters[group] = selectEl.value || 'all';
        syncFilterSelects();
        applyFilters();
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

    syncFilterSelects();
  }

  // --------------------------------------------------------------------------
  // 6. APARICIÓN PROGRESIVA DE TARJETAS EN MESAS DE ARRIME
  // --------------------------------------------------------------------------
  const mesasCards = document.querySelectorAll('.mesa-card-reveal');

  if (mesasCards.length) {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -40px 0px',
          threshold: 0.12
        }
      );

      mesasCards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.top < viewportHeight * 0.92) {
          card.classList.add('is-visible');
        } else {
          card.classList.add('will-animate');
          observer.observe(card);
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. FORMULARIO DE CONTACTO HACIA WHATSAPP
  // --------------------------------------------------------------------------
  const contactoForm = document.getElementById('contactoWhatsappForm');

  if (contactoForm) {
    const whatsappNumber = contactoForm.dataset.whatsappNumber || '';
    const nombreInput = document.getElementById('contactoNombre');
    const descripcionInput = document.getElementById('contactoDescripcion');
    const nombreError = document.getElementById('contactoNombreError');
    const tipoError = document.getElementById('contactoTipoError');

    const perfilButtons = Array.from(contactoForm.querySelectorAll('[data-perfil]'));
    const tipoButtons = Array.from(contactoForm.querySelectorAll('[data-tipo]'));

    let selectedPerfil = contactoForm.dataset.defaultPerfil || 'Particular';
    let selectedTipo = '';

    const setGroupSelection = (buttons, activeBtn) => {
      buttons.forEach((btn) => {
        const isCurrent = btn === activeBtn;
        btn.classList.toggle('is-selected', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });
    };

    const bindChoiceGroup = (buttons, onSelect) => {
      buttons.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          setGroupSelection(buttons, btn);
          onSelect(btn);
        });

        btn.addEventListener('keydown', (e) => {
          let targetIdx = -1;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            targetIdx = (idx + 1) % buttons.length;
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            targetIdx = (idx - 1 + buttons.length) % buttons.length;
          }
          if (targetIdx !== -1) {
            e.preventDefault();
            const targetBtn = buttons[targetIdx];
            targetBtn.focus();
            setGroupSelection(buttons, targetBtn);
            onSelect(targetBtn);
          }
        });
      });
    };

    bindChoiceGroup(perfilButtons, (btn) => {
      selectedPerfil = btn.dataset.perfil || 'Particular';
    });

    bindChoiceGroup(tipoButtons, (btn) => {
      selectedTipo = btn.dataset.tipo || '';
      if (selectedTipo && tipoError) {
        tipoError.hidden = true;
      }
    });

    if (nombreInput) {
      nombreInput.addEventListener('input', () => {
        if (nombreInput.value.trim()) {
          nombreInput.classList.remove('is-invalid');
          nombreInput.removeAttribute('aria-invalid');
          if (nombreError) nombreError.hidden = true;
        }
      });
    }

    contactoForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = nombreInput ? nombreInput.value.trim() : '';
      const descripcion = descripcionInput ? descripcionInput.value.trim() : '';

      let hasError = false;
      let firstInvalidEl = null;

      if (!nombre) {
        hasError = true;
        if (nombreInput) {
          nombreInput.classList.add('is-invalid');
          nombreInput.setAttribute('aria-invalid', 'true');
          firstInvalidEl = nombreInput;
        }
        if (nombreError) nombreError.hidden = false;
      } else if (nombreInput && nombreError) {
        nombreInput.classList.remove('is-invalid');
        nombreInput.removeAttribute('aria-invalid');
        nombreError.hidden = true;
      }

      if (!selectedTipo) {
        hasError = true;
        if (tipoError) tipoError.hidden = false;
        if (!firstInvalidEl && tipoButtons.length > 0) {
          firstInvalidEl = tipoButtons[0];
        }
      } else if (tipoError) {
        tipoError.hidden = true;
      }

      if (hasError) {
        if (firstInvalidEl) firstInvalidEl.focus();
        return;
      }

      const detallesTexto = descripcion || 'Sin detalles adicionales.';
      const mensaje = [
        'Hola! Quisiera consultar por un proyecto en DH Mármoles.',
        '',
        `Nombre: ${nombre}`,
        `Perfil: ${selectedPerfil}`,
        `Tipo de consulta: ${selectedTipo}`,
        `Detalles: ${detallesTexto}`
      ].join('\n');

      const whatsappUrl = buildWhatsAppUrl(whatsappNumber, mensaje);
      contactoForm.dataset.lastWhatsappUrl = whatsappUrl;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // --------------------------------------------------------------------------
  // 8. CARRUSEL EDITORIAL DE INSTAGRAM (Flechas, Teclado, Swipe & Reduced Motion)
  // --------------------------------------------------------------------------
  const igTrack = document.getElementById('igCarouselTrack');
  const igPrevBtn = document.getElementById('igCarouselPrev');
  const igNextBtn = document.getElementById('igCarouselNext');

  if (igTrack) {
    const igCards = Array.from(igTrack.querySelectorAll('.instagram-post-card'));
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const getScrollBehavior = () => (reducedMotionQuery.matches ? 'auto' : 'smooth');

    const getStepSize = () => {
      if (!igCards.length) return igTrack.clientWidth * 0.75;
      const cardRect = igCards[0].getBoundingClientRect();
      const styles = window.getComputedStyle(igTrack);
      const gap = parseFloat(styles.columnGap || styles.gap || '16') || 16;
      return cardRect.width + gap;
    };

    const updateCarouselControls = () => {
      const tolerance = 2;
      const maxScroll = Math.max(0, igTrack.scrollWidth - igTrack.clientWidth);
      if (igPrevBtn) {
        igPrevBtn.disabled = igTrack.scrollLeft <= tolerance;
      }
      if (igNextBtn) {
        igNextBtn.disabled = maxScroll <= tolerance || igTrack.scrollLeft >= maxScroll - tolerance;
      }
    };

    const scrollByStep = (direction) => {
      const step = getStepSize();
      igTrack.scrollBy({
        left: direction * step,
        behavior: getScrollBehavior()
      });
    };

    if (igPrevBtn) {
      igPrevBtn.addEventListener('click', () => scrollByStep(-1));
    }

    if (igNextBtn) {
      igNextBtn.addEventListener('click', () => scrollByStep(1));
    }

    let scrollRafId = 0;
    igTrack.addEventListener(
      'scroll',
      () => {
        if (scrollRafId) return;
        scrollRafId = requestAnimationFrame(() => {
          scrollRafId = 0;
          updateCarouselControls();
        });
      },
      { passive: true }
    );

    const focusAndRevealCard = (targetCard) => {
      if (!targetCard) return;
      targetCard.focus({ preventScroll: true });
      const cardLeft = targetCard.offsetLeft - igTrack.offsetLeft;
      const cardRight = cardLeft + targetCard.offsetWidth;
      const viewLeft = igTrack.scrollLeft;
      const viewRight = viewLeft + igTrack.clientWidth;

      if (cardLeft < viewLeft) {
        igTrack.scrollTo({ left: cardLeft, behavior: getScrollBehavior() });
      } else if (cardRight > viewRight) {
        igTrack.scrollTo({
          left: cardRight - igTrack.clientWidth,
          behavior: getScrollBehavior()
        });
      }
    };

    igTrack.addEventListener('keydown', (e) => {
      const activeIdx = igCards.indexOf(document.activeElement);

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (activeIdx !== -1) {
          focusAndRevealCard(igCards[Math.min(activeIdx + 1, igCards.length - 1)]);
        } else {
          scrollByStep(1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (activeIdx !== -1) {
          focusAndRevealCard(igCards[Math.max(activeIdx - 1, 0)]);
        } else {
          scrollByStep(-1);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        if (activeIdx !== -1 && igCards.length > 0) {
          focusAndRevealCard(igCards[0]);
        } else {
          igTrack.scrollTo({ left: 0, behavior: getScrollBehavior() });
        }
      } else if (e.key === 'End') {
        e.preventDefault();
        if (activeIdx !== -1 && igCards.length > 0) {
          focusAndRevealCard(igCards[igCards.length - 1]);
        } else {
          igTrack.scrollTo({ left: igTrack.scrollWidth, behavior: getScrollBehavior() });
        }
      }
    });

    window.addEventListener('resize', updateCarouselControls, { passive: true });
    window.addEventListener('load', updateCarouselControls, { passive: true });
    updateCarouselControls();
  }

  // --------------------------------------------------------------------------
  // 9. REVEAL SUAVE DE ENTRADA — MUESTRARIO DE MATERIALES (100% CSP-SAFE)
  // --------------------------------------------------------------------------
  const materialesGrid = document.getElementById('materialesGrid');
  if (materialesGrid) {
    const materialCards = Array.from(materialesGrid.querySelectorAll('[data-material-reveal]'));
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window && materialCards.length > 0) {
      materialesGrid.classList.add('mat-reveal-ready');

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
      );

      materialCards.forEach((card) => revealObserver.observe(card));
    }
  }

  // --------------------------------------------------------------------------
  // 10. FILTRO POR MARCA — SUBPÁGINAS DE MATERIALES (/materiales/[familia])
  // --------------------------------------------------------------------------
  const materialBrandFilters = document.getElementById('materialBrandFilters');
  const materialModelsGrid = document.getElementById('materialModelsGrid');
  const materialModelsCount = document.getElementById('materialModelsCount');

  if (materialBrandFilters && materialModelsGrid) {
    const filterButtons = Array.from(
      materialBrandFilters.querySelectorAll('[data-brand-filter]')
    );
    const modelCards = Array.from(materialModelsGrid.querySelectorAll('[data-brand]'));

    const applyBrandFilter = (selectedBrand) => {
      let visibleCount = 0;

      modelCards.forEach((card) => {
        const cardBrand = card.getAttribute('data-brand') || '';
        const shouldShow = selectedBrand === 'all' || cardBrand === selectedBrand;
        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      filterButtons.forEach((btn) => {
        const isCurrent = btn.getAttribute('data-brand-filter') === selectedBrand;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      if (materialModelsCount) {
        materialModelsCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'modelo' : 'modelos'}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetBrand = btn.getAttribute('data-brand-filter') || 'all';
        applyBrandFilter(targetBrand);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11. GALERÍA DE MINIATURAS — FICHA DE MATERIAL (/materiales/[familia]/[slug])
  // --------------------------------------------------------------------------
  const materialGallery = document.getElementById('materialGallery');
  const materialMainImg = document.getElementById('materialMainImg');

  if (materialGallery && materialMainImg) {
    const thumbButtons = Array.from(materialGallery.querySelectorAll('[data-gallery-src]'));

    thumbButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSrc = btn.getAttribute('data-gallery-src');
        const nextAlt = btn.getAttribute('data-gallery-alt') || '';
        if (!nextSrc) return;

        materialMainImg.setAttribute('src', nextSrc);
        materialMainImg.setAttribute('alt', nextAlt);

        thumbButtons.forEach((item) => {
          const isCurrent = item === btn;
          item.classList.toggle('is-active', isCurrent);
          item.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        });
      });
    });
  }
});
