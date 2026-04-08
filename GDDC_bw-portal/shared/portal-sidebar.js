/* Portal Sidebar Injection — Trainings BW
   Fügt dynamisch Topbar und Sidebar in jede Portal-Seite ein.
   Verwendung: <script src="../shared/portal-sidebar.js"></script>
   Vor dem Script muss <div id="bw-portal-app"> existieren.
*/

(function () {
  'use strict';

  // Aktive Seite ermitteln
  const currentFile = window.location.pathname.split('/').pop() || 'dashboard.html';

  function isActive(href) {
    return currentFile === href || currentFile === href.replace('.html', '') + '.html';
  }

  function navItem(href, icon, label, badge) {
    const active = isActive(href) ? ' active' : '';
    const badgeHtml = badge ? `<span class="bw-sidebar-badge">${badge}</span>` : '';
    return `<a href="${href}" class="bw-sidebar-item${active}">
      <svg class="bw-sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">${icon}</svg>
      <span class="bw-sidebar-label">${label}</span>${badgeHtml}
    </a>`;
  }

  const icons = {
    dashboard: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    dozenten: '<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
    konzepte: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>',
    unterlagen: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z"/>',
    handbuch: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
    mail: '<path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
    audit: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
    rollen: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>',
    dsgvo: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
  };

  const html = `
<header class="bw-topbar">
  <a href="dashboard.html" class="bw-topbar-brand">
    <img src="../shared/logos/Schengen_C.svg" alt="GDDC Logo" class="bw-topbar-logo">
    <div class="bw-topbar-divider"></div>
    <div><div class="bw-topbar-title">Trainings BW</div><div class="bw-topbar-subtitle">Informationsportal</div></div>
  </a>
  <div class="bw-topbar-spacer"></div>
  <div class="bw-topbar-actions">
    <div class="bw-role-badge"><div class="bw-role-dot"></div><span class="bw-role-badge-label">Administrator</span></div>
    <button class="bw-icon-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg><span class="bw-notification-dot"></span></button>
    <div class="bw-avatar">MB</div>
  </div>
</header>
<div class="bw-shell">
  <nav class="bw-sidebar">
    <div class="bw-sidebar-section-label">Verwaltung</div>
    <div class="bw-sidebar-nav">
      ${navItem('dashboard.html', icons.dashboard, 'Dashboard')}
      ${navItem('dozenten-liste.html', icons.dozenten, 'Dozenten')}
      ${navItem('feinkonzepte-kanban.html', icons.konzepte, 'Feinkonzepte', '3')}
      ${navItem('seminarunterlagen.html', icons.unterlagen, 'Seminarunterlagen')}
      ${navItem('dozentenhandbuch.html', icons.handbuch, 'Dozentenhandbuch')}
      <div class="bw-sidebar-section-label">Administration</div>
      ${navItem('mail-center.html', icons.mail, 'Mail-Center')}
      ${navItem('audit-log.html', icons.audit, 'Audit-Log')}
      ${navItem('rollen-rechte.html', icons.rollen, 'Rollen &amp; Rechte')}
      ${navItem('einstellungen-dsgvo.html', icons.dsgvo, 'DSGVO &amp; Einstellungen')}
    </div>
    <div class="bw-sidebar-toggle">
      <button class="bw-sidebar-toggle-btn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>
        <span class="bw-sidebar-label">Einklappen</span>
      </button>
    </div>
  </nav>
  <div class="bw-main" id="bw-main-content">`;

  document.write(html);
})();
