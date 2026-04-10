/* shell.js — Trainings BW Portal Shell Injection
   Schreibt Topbar + Sidebar synchron per document.write.
   Verwendung: <body data-portal="portal|lms" data-page="dashboard" data-role="Administrator" data-initials="MB">
               <script src="../shared/shell.js"></script>
*/
(function () {
  'use strict';

  var B  = document.body;
  var portal   = B.getAttribute('data-portal')   || 'portal';
  var page     = B.getAttribute('data-page')     || '';
  var role     = B.getAttribute('data-role')     || 'Benutzer';
  var initials = B.getAttribute('data-initials') || '??';

  /* ---- Icons ---- */
  var I = {
    dashboard:  '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
    dozenten:   '<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
    konzepte:   '<path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>',
    unterlagen: '<path stroke-linecap="round" stroke-linejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z"/>',
    handbuch:   '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
    mail:       '<path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
    audit:      '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
    rollen:     '<path stroke-linecap="round" stroke-linejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"/>',
    dsgvo:      '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>',
    katalog:    '<path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/>',
    fortschritt:'<path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>',
    zertifikat: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
    trainer:    '<path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>',
    uebung:     '<path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"/><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    lba:        '<path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>',
    gruppen:    '<path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
    baukasten:  '<path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle cx="12" cy="12" r="3"/>',
    kpi:        '<path stroke-linecap="round" stroke-linejoin="round" d="M16 8v8m-4-5v5m-4-2v2M4 20h16M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z"/>',
  };

  function ni(href, icon, label, badge) {
    var slug = href.replace('.html', '');
    var a = (page === slug) ? ' active' : '';
    var b = badge ? '<span class="bw-sidebar-badge">' + badge + '</span>' : '';
    return '<a href="' + href + '" class="bw-sidebar-item' + a + '">'
      + '<svg class="bw-sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">' + I[icon] + '</svg>'
      + '<span class="bw-sidebar-label">' + label + '</span>' + b
      + '</a>';
  }

  function sec(label) {
    return '<div class="bw-sidebar-section-label">' + label + '</div>';
  }

  /* ---- Nav configs ---- */
  var portalNav = [
    ni('dashboard.html',           'dashboard',  'Dashboard'),
    ni('dozenten-liste.html',      'dozenten',   'Dozenten'),
    ni('feinkonzepte-kanban.html', 'konzepte',   'Feinkonzepte', '3'),
    ni('seminarunterlagen.html',   'unterlagen', 'Seminarunterlagen'),
    ni('dozentenhandbuch.html',    'handbuch',   'Dozentenhandbuch'),
    sec('Administration'),
    ni('mail-center.html',         'mail',       'Mail-Center'),
    ni('audit-log.html',           'audit',      'Audit-Log'),
    ni('rollen-rechte.html',       'rollen',     'Rollen &amp; Rechte'),
    ni('einstellungen-dsgvo.html', 'dsgvo',      'DSGVO &amp; Einstellungen'),
  ].join('');

  var lmsNav = [
    ni('teilnehmer-dashboard.html',    'dashboard',   'Dashboard'),
    ni('kurskatalog.html',             'katalog',     'Kurskatalog'),
    ni('mein-fortschritt.html',        'fortschritt', 'Mein Fortschritt'),
    ni('zertifikate.html',             'zertifikat',  'Zertifikate'),
    ni('pruefungstrainer.html',        'trainer',     'Prüfungstrainer'),
    ni('interaktive-uebung.html',      'uebung',      'Übungen'),
    ni('a2-pruefung-lba-hinweis.html', 'lba',         'LBA A2-Prüfung'),
    sec('Administration'),
    ni('dozent-gruppen.html',          'gruppen',     'Dozent-Gruppen'),
    ni('kursadmin-baukasten.html',     'baukasten',   'Kurs-Baukasten'),
    ni('supervisor-kpi.html',          'kpi',         'Supervisor KPIs'),
    ni('dsgvo-center.html',            'dsgvo',       'DSGVO-Center'),
  ].join('');

  var isLms      = portal === 'lms';
  var navItems   = isLms ? lmsNav : portalNav;
  var dashHref   = isLms ? 'teilnehmer-dashboard.html' : 'dashboard.html';
  var subtitle   = isLms ? 'Lernportal' : 'Informationsportal';
  var secLabel   = isLms ? 'Lernbereich' : 'Verwaltung';

  document.write(
    '<header class="bw-topbar">'
    + '<a href="' + dashHref + '" class="bw-topbar-brand">'
    +   '<img src="../shared/logos/Schengen_C_blue.svg" alt="GDDC" class="bw-topbar-logo">'
    +   '<div style="display:flex;flex-direction:column;line-height:1.25;">'
    +     '<span style="font-size:11px;font-weight:400;color:var(--bw-text-muted);letter-spacing:0.02em;">German Dynamic Drone Center</span>'
    +     '<span style="font-size:10px;font-weight:600;color:var(--bw-accent);text-transform:uppercase;letter-spacing:0.09em;">' + subtitle + '</span>'
    +   '</div>'
    + '</a>'
    + '<div class="bw-topbar-spacer"></div>'
    + '<div class="bw-topbar-actions">'
    +   '<div class="bw-role-badge"><div class="bw-role-dot"></div><span class="bw-role-badge-label">' + role + '</span></div>'
    +   '<button class="bw-icon-btn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg><span class="bw-notification-dot"></span></button>'
    +   '<div class="bw-avatar">' + initials + '</div>'
    + '</div>'
    + '</header>'
    + '<div class="bw-shell">'
    +   '<nav class="bw-sidebar">'
    +     '<div class="bw-sidebar-section-label">' + secLabel + '</div>'
    +     '<div class="bw-sidebar-nav">' + navItems + '</div>'
    +     '<div class="bw-sidebar-toggle"><button class="bw-sidebar-toggle-btn">'
    +       '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/></svg>'
    +       '<span class="bw-sidebar-label">Einklappen</span>'
    +     '</button></div>'
    +   '</nav>'
    +   '<div class="bw-main">'
  );
})();
