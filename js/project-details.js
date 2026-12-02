/**
 * Case study detail page renderer for project.html.
 * Renders only supplied project details and CV-documented design process (for AVIOR only).
 */
(function () {
  'use strict';

  var container = document.getElementById('caseStudyContainer');
  if (!container || !window.PORTFOLIO_APP) return;

  var app = window.PORTFOLIO_APP;
  var projects = window.PORTFOLIO_PROJECTS || [];

  function getProjectIdFromUrl() {
    var params = new URLSearchParams(window.location.search);
    return params.get('id') || (projects[0] ? projects[0].id : '');
  }

  function renderCaseStudy() {
    var lang = app.getLang();
    var targetId = getProjectIdFromUrl();
    var index = projects.findIndex(function (p) { return p.id === targetId; });

    if (index === -1) {
      document.title = app.t('caseStudy.notFoundTitle') + ' — ' + app.localize(window.PORTFOLIO_CONFIG.personal.name);
      container.innerHTML =
        '<section class="case-hero">' +
          '<a class="back-link" href="index.html#projects">' +
            '<svg class="flip-rtl" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
              '<path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>' +
            '<span>' + app.escapeHtml(app.t('caseStudy.backToProjects')) + '</span>' +
          '</a>' +
          '<h1 class="case-title">' + app.escapeHtml(app.t('caseStudy.notFoundTitle')) + '</h1>' +
          '<p class="case-lead">' + app.escapeHtml(app.t('caseStudy.notFoundDesc')) + '</p>' +
        '</section>';
      return;
    }

    var project = projects[index];
    var data = project[lang] || project.en;
    var prevProject = projects[(index - 1 + projects.length) % projects.length];
    var nextProject = projects[(index + 1) % projects.length];
    var prevData = prevProject[lang] || prevProject.en;
    var nextData = nextProject[lang] || nextProject.en;

    document.title = data.title + ' — ' + app.t('meta.caseStudySuffix');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', data.description);

    var featuresHtml = (data.features || []).map(function (feat) {
      return '<li><span>' + app.escapeHtml(feat) + '</span></li>';
    }).join('');

    var processSectionHtml = '';
    if (data.processSteps && data.processSteps.length > 0) {
      var stepsHtml = data.processSteps.map(function (step, idx) {
        var num = String(idx + 1).padStart(2, '0');
        return (
          '<div class="process-step">' +
            '<span class="process-step-num">' + app.escapeHtml(num) + '</span>' +
            '<span>' + app.escapeHtml(step) + '</span>' +
          '</div>'
        );
      }).join('');

      processSectionHtml =
        '<article class="surface-card case-card is-full reveal">' +
          '<h2>' + app.escapeHtml(app.t('caseStudy.processTitle')) + '</h2>' +
          (data.processNote ? '<p>' + app.escapeHtml(data.processNote) + '</p>' : '') +
          '<div class="process-grid">' + stepsHtml + '</div>' +
        '</article>';
    }

    container.innerHTML =
      '<section class="case-hero">' +
        '<a class="back-link" href="index.html#projects">' +
          '<svg class="flip-rtl" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
          '<span>' + app.escapeHtml(app.t('nav.backHome')) + '</span>' +
        '</a>' +
        '<div class="reveal is-visible">' +
          '<span class="eyebrow">' + app.escapeHtml(project.number + ' · ' + data.category) + '</span>' +
          '<h1 class="case-title">' + app.escapeHtml(data.title) + '</h1>' +
          '<p class="case-lead">' + app.escapeHtml(data.description) + '</p>' +
        '</div>' +
        '<div class="case-cover-frame reveal is-visible">' +
          '<img src="' + app.escapeHtml(project.cover) + '" alt="' + app.escapeHtml(data.coverAlt) + '">' +
        '</div>' +
      '</section>' +
      '<section class="case-sections">' +
        '<article class="surface-card case-card reveal">' +
          '<h2>' + app.escapeHtml(app.t('caseStudy.overviewTitle')) + '</h2>' +
          '<p>' + app.escapeHtml(data.overview) + '</p>' +
        '</article>' +
        '<article class="surface-card case-card reveal">' +
          '<h2>' + app.escapeHtml(app.t('caseStudy.featuresTitle')) + '</h2>' +
          '<ul class="feature-list">' + featuresHtml + '</ul>' +
        '</article>' +
        processSectionHtml +
      '</section>' +
      '<nav class="case-nav-bar" aria-label="Case study pagination">' +
        '<a class="btn btn-secondary" href="project.html?id=' + encodeURIComponent(prevProject.id) + '">' +
          '<svg class="flip-rtl" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M19 12H5M5 12L11 6M5 12L11 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
          '<span>' + app.escapeHtml(app.t('caseStudy.prevProject') + ': ' + prevData.shortTitle) + '</span>' +
        '</a>' +
        '<a class="btn btn-ghost" href="index.html#projects">' + app.escapeHtml(app.t('caseStudy.allProjects')) + '</a>' +
        '<a class="btn btn-primary" href="project.html?id=' + encodeURIComponent(nextProject.id) + '">' +
          '<span>' + app.escapeHtml(app.t('caseStudy.nextProject') + ': ' + nextData.shortTitle) + '</span>' +
          '<svg class="flip-rtl" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
            '<path d="M5 12H19M19 12L13 6M19 12L13 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '</svg>' +
        '</a>' +
      '</nav>';

    if (typeof app.observeReveals === 'function') app.observeReveals();
  }

  renderCaseStudy();
  app.onLangChange(renderCaseStudy);
})();
