/**
 * Main portfolio controller: language switching, capsule navigation,
 * dynamic Bento Grid & section rendering, certificate modal, and reveal animations.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'ahmed-portfolio-lang';
  var config = window.PORTFOLIO_CONFIG;
  var projects = window.PORTFOLIO_PROJECTS || [];
  var dict = window.PORTFOLIO_TRANSLATIONS || {};

  function getInitialLang() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'en' || stored === 'ar') return stored;
    } catch (e) {}
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  var currentLang = getInitialLang();
  var langChangeListeners = [];

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function resolvePath(obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function t(path) {
    var langDict = dict[currentLang] || dict.en || {};
    var val = resolvePath(langDict, path);
    if (val !== undefined) return val;
    return resolvePath(dict.en || {}, path) || '';
  }

  function localize(field) {
    if (field && typeof field === 'object' && !Array.isArray(field)) {
      return field[currentLang] || field.en || '';
    }
    return field || '';
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    if (!document.getElementById('caseStudyContainer')) {
      document.title = t('meta.title');
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val) el.setAttribute('aria-label', val);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-config]').forEach(function (el) {
      var key = el.getAttribute('data-config');
      var val = localize(config.personal[key]);
      if (val) el.textContent = val;
    });

    var langBtn = document.getElementById('langToggle');
    if (langBtn) {
      langBtn.setAttribute('aria-label', t('a11y.langSwitch'));
      langBtn.querySelectorAll('[data-lang-opt]').forEach(function (pill) {
        pill.classList.toggle('is-active', pill.getAttribute('data-lang-opt') === currentLang);
      });
    }

    var menuBtn = document.getElementById('menuToggle');
    if (menuBtn) menuBtn.setAttribute('aria-label', t('a11y.openMenu'));

    var closeModalBtn = document.getElementById('closeCertModal');
    if (closeModalBtn) closeModalBtn.setAttribute('aria-label', t('a11y.closeModal'));
  }

  function renderProjectsGrid() {
    var grid = document.getElementById('projectsGrid');
    if (!grid) return;

    var ctaLabel = t('projects.viewCaseStudy');
    grid.innerHTML = projects.map(function (proj, idx) {
      var data = proj[currentLang] || proj.en;
      var href = 'project.html?id=' + encodeURIComponent(proj.id);
      return (
        '<article class="project-card ' + escapeHtml(proj.bentoSpan || 'bento-standard') + ' reveal" style="--reveal-delay:' + (idx * 80) + 'ms;">' +
          '<a class="project-cover-wrap" href="' + href + '" aria-label="' + escapeHtml(data.title) + '">' +
            '<span class="project-number">' + escapeHtml(proj.number) + '</span>' +
            '<img src="' + escapeHtml(proj.cover) + '" alt="' + escapeHtml(data.coverAlt) + '" loading="lazy">' +
          '</a>' +
          '<div class="project-body">' +
            '<span class="project-category">' + escapeHtml(data.category) + '</span>' +
            '<h3 class="project-title">' + escapeHtml(data.title) + '</h3>' +
            '<p class="project-desc">' + escapeHtml(data.description) + '</p>' +
            '<div class="project-footer">' +
              '<a class="case-study-link" href="' + href + '">' +
                '<span>' + escapeHtml(ctaLabel) + '</span>' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
                  '<path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
                '</svg>' +
              '</a>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderAboutMeta() {
    var langList = document.getElementById('languagesList');
    if (langList) {
      langList.innerHTML = config.languages.map(function (item) {
        return '<span>' + escapeHtml(localize(item.name)) + ' — ' + escapeHtml(localize(item.level)) + '</span>';
      }).join('');
    }

    var eduBrief = document.getElementById('aboutEducationBrief');
    if (eduBrief) {
      eduBrief.textContent = localize(config.education.institution) + ' (' + config.education.period + ')';
    }
  }

  function renderSkillsGrid() {
    var grid = document.getElementById('skillsGrid');
    if (!grid) return;

    grid.innerHTML = config.skills.map(function (group) {
      var pills = group.items.map(function (item) {
        return '<span class="skill-pill">' + escapeHtml(item) + '</span>';
      }).join('');
      return (
        '<article class="surface-card skill-card reveal is-visible" data-skill-id="' + escapeHtml(group.id) + '">' +
          '<h3 class="skill-card-title">' + escapeHtml(localize(group.title)) + '</h3>' +
          '<div class="pill-list">' + pills + '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderCredentials() {
    var certCard = document.getElementById('certificateCard');
    var cert = config.documents.certificate;
    if (certCard) {
      var topicsHtml = (cert.topics[currentLang] || cert.topics.en).map(function (topic) {
        return '<span class="skill-pill">' + escapeHtml(topic) + '</span>';
      }).join('');

      certCard.innerHTML =
        '<div>' +
          '<span class="eyebrow">' + escapeHtml(t('credentials.certBadge')) + '</span>' +
          '<h3 class="credential-title">' + escapeHtml(localize(cert.name)) + '</h3>' +
        '</div>' +
        '<div class="cert-meta-grid">' +
          '<div class="cert-meta-item"><small>' + escapeHtml(t('credentials.orgLabel')) + '</small><strong>' + escapeHtml(localize(cert.organization)) + '</strong></div>' +
          '<div class="cert-meta-item"><small>' + escapeHtml(t('credentials.recipientLabel')) + '</small><strong>' + escapeHtml(localize(cert.recipient)) + '</strong></div>' +
          '<div class="cert-meta-item"><small>' + escapeHtml(t('credentials.durationLabel')) + '</small><strong>' + escapeHtml(localize(cert.duration)) + '</strong></div>' +
          '<div class="cert-meta-item"><small>' + escapeHtml(t('credentials.dateLabel')) + '</small><strong>' + escapeHtml(localize(cert.completionDate)) + '</strong></div>' +
        '</div>' +
        '<div>' +
          '<p class="cert-topics-label">' + escapeHtml(t('credentials.topicsLabel')) + '</p>' +
          '<div class="pill-list">' + topicsHtml + '</div>' +
        '</div>' +
        '<div class="credential-actions">' +
          '<button type="button" class="btn btn-primary" id="openCertModalBtn">' + escapeHtml(t('credentials.viewCert')) + '</button>' +
          '<a href="' + escapeHtml(cert.path) + '" download="' + escapeHtml(cert.filename) + '" class="btn btn-secondary">' + escapeHtml(t('credentials.downloadCert')) + '</a>' +
        '</div>';

      var openBtn = document.getElementById('openCertModalBtn');
      if (openBtn) openBtn.addEventListener('click', openCertificateModal);
    }

    var eduCard = document.getElementById('educationCard');
    var edu = config.education;
    if (eduCard) {
      eduCard.innerHTML =
        '<div>' +
          '<span class="eyebrow">' + escapeHtml(t('credentials.eduBadge')) + '</span>' +
          '<h3 class="credential-title">' + escapeHtml(localize(edu.degree)) + '</h3>' +
          '<div class="edu-details">' +
            '<span class="edu-school">' + escapeHtml(localize(edu.institution)) + '</span>' +
            '<div class="edu-tags">' +
              '<span class="edu-tag">' + escapeHtml(edu.period) + '</span>' +
              '<span class="edu-tag">' + escapeHtml(localize(edu.location)) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="meta-box">' +
          '<span class="meta-box-label">' + escapeHtml(t('about.languagesLabel')) + '</span>' +
          '<div class="meta-box-value lang-list">' +
            config.languages.map(function (item) {
              return '<span>' + escapeHtml(localize(item.name)) + ' — ' + escapeHtml(localize(item.level)) + '</span>';
            }).join('') +
          '</div>' +
        '</div>';
    }
  }

  function renderContactAndFooter() {
    var methodsEl = document.getElementById('contactMethods');
    if (methodsEl) {
      methodsEl.innerHTML =
        '<a class="contact-method" href="mailto:' + escapeHtml(config.personal.email) + '">' +
          '<small>' + escapeHtml(t('contact.emailLabel')) + '</small>' +
          '<strong>' + escapeHtml(config.personal.email) + '</strong>' +
        '</a>' +
        '<a class="contact-method" href="' + escapeHtml(config.personal.phoneHref) + '">' +
          '<small>' + escapeHtml(t('contact.phoneLabel')) + '</small>' +
          '<strong dir="ltr">' + escapeHtml(config.personal.phoneDisplay) + '</strong>' +
        '</a>' +
        '<a class="contact-method" href="' + escapeHtml(config.personal.whatsappUrl) + '" target="_blank" rel="noopener noreferrer">' +
          '<small>' + escapeHtml(t('contact.whatsappLabel')) + '</small>' +
          '<strong>' + escapeHtml(t('contact.whatsappAction')) + '</strong>' +
        '</a>';
    }

    var socialsHtml = config.socials.map(function (soc) {
      return (
        '<a class="social-pill" href="' + escapeHtml(soc.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span>' + escapeHtml(soc.label) + '</span>' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
        '</a>'
      );
    }).join('');

    var contactSocials = document.getElementById('contactSocials');
    if (contactSocials) contactSocials.innerHTML = socialsHtml;

    var footerSocials = document.getElementById('footerSocials');
    if (footerSocials) {
      footerSocials.innerHTML = config.socials.map(function (soc) {
        return '<li><a href="' + escapeHtml(soc.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(soc.label) + '</a></li>';
      }).join('');
    }
  }

  function renderAll() {
    applyStaticTranslations();
    renderProjectsGrid();
    renderAboutMeta();
    renderSkillsGrid();
    renderCredentials();
    renderContactAndFooter();
    observeReveals();
    langChangeListeners.forEach(function (fn) {
      fn(currentLang);
    });
  }

  function setLanguage(nextLang) {
    if (nextLang !== 'en' && nextLang !== 'ar') return;
    currentLang = nextLang;
    try {
      localStorage.setItem(STORAGE_KEY, nextLang);
    } catch (e) {}
    renderAll();
  }

  /* Certificate modal */
  var lastFocusedBeforeModal = null;

  function openCertificateModal() {
    var modal = document.getElementById('certificateModal');
    var frame = document.getElementById('certPdfFrame');
    if (!modal || !frame) return;
    lastFocusedBeforeModal = document.activeElement;
    frame.src = config.documents.certificate.path;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = document.getElementById('closeCertModal');
    if (closeBtn) closeBtn.focus();
  }

  function closeCertificateModal() {
    var modal = document.getElementById('certificateModal');
    var frame = document.getElementById('certPdfFrame');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (frame) frame.src = 'about:blank';
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
      lastFocusedBeforeModal.focus();
    }
  }

  function initNavigationAndUi() {
    var langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.addEventListener('click', function () {
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
      });
    }

    var menuToggle = document.getElementById('menuToggle');
    var mobileDrawer = document.getElementById('mobileDrawer');
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', function () {
        var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        mobileDrawer.classList.toggle('is-open', !expanded);
        mobileDrawer.setAttribute('aria-hidden', String(expanded));
      });

      mobileDrawer.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          menuToggle.setAttribute('aria-expanded', 'false');
          mobileDrawer.classList.remove('is-open');
          mobileDrawer.setAttribute('aria-hidden', 'true');
        });
      });
    }

    var capsuleNav = document.getElementById('capsuleNav');
    var progressBar = document.getElementById('scrollProgress');
    var navLinks = document.querySelectorAll('#desktopNavLinks .nav-link[data-nav]');
    var sections = ['projects', 'about', 'skills', 'credentials', 'contact']
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    function onScroll() {
      if (capsuleNav) {
        capsuleNav.classList.toggle('is-scrolled', window.scrollY > 24);
      }
      if (progressBar) {
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
        progressBar.style.width = pct.toFixed(2) + '%';
      }
      if (sections.length && navLinks.length) {
        var activeId = '';
        var marker = window.scrollY + 180;
        sections.forEach(function (sec) {
          if (marker >= sec.offsetTop) activeId = sec.id;
        });
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('data-nav') === activeId);
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    var certModal = document.getElementById('certificateModal');
    var closeBtn = document.getElementById('closeCertModal');
    if (closeBtn) closeBtn.addEventListener('click', closeCertificateModal);
    if (certModal) {
      certModal.addEventListener('click', function (e) {
        if (e.target === certModal) closeCertificateModal();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && certModal && certModal.classList.contains('is-open')) {
        closeCertificateModal();
      }
    });

    /* Scroll reveal */
    observeReveals();

    /* Feedback & direct message form */
    initFeedbackForm();

    /* Custom magnetic cursor, pointer spotlight & portrait 3D tilt */
    initPointerEffects();
  }

  function initFeedbackForm() {
    var form = document.getElementById('feedbackForm');
    if (!form) return;

    var nameInput = document.getElementById('visitorName');
    var emailInput = document.getElementById('visitorEmail');
    var phoneInput = document.getElementById('visitorPhone');
    var topicSelect = document.getElementById('visitorTopic');
    var messageInput = document.getElementById('visitorMessage');
    var statusEl = document.getElementById('feedbackStatus');
    var whatsappBtn = document.getElementById('sendWhatsappBtn');

    function showStatus(text, isError) {
      if (!statusEl) return;
      statusEl.textContent = text;
      statusEl.hidden = false;
      statusEl.className = 'form-status ' + (isError ? 'is-error' : 'is-success');
    }

    function getFormPayload() {
      var name = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      var phone = phoneInput ? phoneInput.value.trim() : '';
      var message = messageInput ? messageInput.value.trim() : '';
      var topicText = topicSelect && topicSelect.selectedOptions[0]
        ? topicSelect.selectedOptions[0].textContent.trim()
        : '';

      var emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!name || !emailValid || !message) {
        showStatus(t('contact.errorRequired'), true);
        if (!name && nameInput) nameInput.focus();
        else if (!emailValid && emailInput) emailInput.focus();
        else if (!message && messageInput) messageInput.focus();
        return null;
      }

      var lines = [
        'Name: ' + name,
        'Email: ' + email
      ];
      if (phone) lines.push('Phone/WhatsApp: ' + phone);
      if (topicText) lines.push('Type: ' + topicText);
      lines.push('', 'Message / Feedback:', message);

      return {
        subject: '[' + (topicText || 'Portfolio') + '] Message from ' + name,
        body: lines.join('\n')
      };
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var payload = getFormPayload();
      if (!payload) return;
      showStatus(t('contact.sentReadyEmail'), false);
      var mailtoUrl =
        'mailto:' + encodeURIComponent(config.personal.email) +
        '?subject=' + encodeURIComponent(payload.subject) +
        '&body=' + encodeURIComponent(payload.body);
      window.location.href = mailtoUrl;
    });

    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function () {
        var payload = getFormPayload();
        if (!payload) return;
        showStatus(t('contact.sentReadyWhatsapp'), false);
        var waUrl = config.personal.whatsappUrl + '?text=' + encodeURIComponent(payload.body);
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }
  }

  function observeReveals() {
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      revealEls.forEach(function (el) {
        if (!el.classList.contains('is-visible')) observer.observe(el);
      });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  function initPointerEffects() {
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduced || !finePointer) return;

    var aura = document.createElement('div');
    aura.className = 'cursor-aura';
    aura.setAttribute('aria-hidden', 'true');

    var ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    var dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    document.body.appendChild(aura);
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    var targetX = -200, targetY = -200;
    var ringX = -200, ringY = -200;
    var auraX = -200, auraY = -200;
    var visible = false;

    function tick() {
      ringX += (targetX - ringX) * 0.22;
      ringY += (targetY - ringY) * 0.22;
      auraX += (targetX - auraX) * 0.1;
      auraY += (targetY - auraY) * 0.1;

      dot.style.transform = 'translate3d(' + targetX + 'px, ' + targetY + 'px, 0)';
      ring.style.transform = 'translate3d(' + ringX.toFixed(2) + 'px, ' + ringY.toFixed(2) + 'px, 0)';
      aura.style.transform = 'translate3d(' + auraX.toFixed(2) + 'px, ' + auraY.toFixed(2) + 'px, 0)';
      window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);

    document.addEventListener('pointermove', function (e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = targetX; ringY = targetY;
        auraX = targetX; auraY = targetY;
        aura.classList.add('is-visible');
        ring.classList.add('is-visible');
        dot.classList.add('is-visible');
      }

      var spotTarget = e.target.closest('.project-card, .surface-card');
      if (spotTarget) {
        var rect = spotTarget.getBoundingClientRect();
        spotTarget.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        spotTarget.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      }

      var isProjectCard = Boolean(e.target.closest('.project-card'));
      var isInteractive = Boolean(e.target.closest('a, button, .contact-method, .skill-pill'));
      ring.classList.toggle('is-card', isProjectCard && !isInteractive);
      ring.classList.toggle('is-hovering', isInteractive);
    }, { passive: true });

    document.addEventListener('pointerdown', function () {
      ring.classList.add('is-pressing');
    });

    document.addEventListener('pointerup', function () {
      ring.classList.remove('is-pressing');
    });

    document.addEventListener('mouseleave', function () {
      visible = false;
      aura.classList.remove('is-visible');
      ring.classList.remove('is-visible');
      dot.classList.remove('is-visible');
    });

    /* Subtle 3D tilt on Hero Portrait Card */
    var portraitCard = document.querySelector('.hero-portrait-card');
    if (portraitCard) {
      portraitCard.addEventListener('pointermove', function (e) {
        var r = portraitCard.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        portraitCard.style.transform =
          'perspective(900px) rotateX(' + (-py * 7).toFixed(2) + 'deg) rotateY(' + (px * 7).toFixed(2) + 'deg) translateY(-2px)';
      });
      portraitCard.addEventListener('pointerleave', function () {
        portraitCard.style.transform = '';
      });
    }

    /* Subtle magnetic pull on primary buttons */
    document.addEventListener('pointermove', function (e) {
      var btn = e.target.closest('.btn-primary, .nav-cta, .case-study-link');
      document.querySelectorAll('.is-magnetic-active').forEach(function (el) {
        if (el !== btn) {
          el.style.transform = '';
          el.classList.remove('is-magnetic-active');
        }
      });
      if (btn) {
        var r = btn.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        var dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
        btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px, ' + dy.toFixed(1) + 'px, 0)';
        btn.classList.add('is-magnetic-active');
      }
    }, { passive: true });
  }

  window.PORTFOLIO_APP = {
    getLang: function () { return currentLang; },
    t: t,
    localize: localize,
    escapeHtml: escapeHtml,
    observeReveals: observeReveals,
    onLangChange: function (fn) {
      if (typeof fn === 'function') langChangeListeners.push(fn);
    }
  };

  renderAll();
  initNavigationAndUi();
})();
