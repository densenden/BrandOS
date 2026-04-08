/* Shared Navigation JS — Trainings BW Portal */

(function () {
  'use strict';

  // Sidebar collapse toggle
  const sidebar = document.querySelector('.bw-sidebar');
  const main = document.querySelector('.bw-main');
  const footer = document.querySelector('.bw-footer');
  const toggleBtn = document.querySelector('.bw-sidebar-toggle-btn');

  const COLLAPSED_KEY = 'bw-sidebar-collapsed';

  function applySidebarState(collapsed) {
    if (!sidebar) return;
    sidebar.classList.toggle('collapsed', collapsed);
    if (main) main.classList.toggle('sidebar-collapsed', collapsed);
    if (footer) footer.classList.toggle('sidebar-collapsed', collapsed);
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const isCollapsed = sidebar.classList.contains('collapsed');
      applySidebarState(!isCollapsed);
      localStorage.setItem(COLLAPSED_KEY, (!isCollapsed).toString());
    });
  }

  // Restore state from localStorage
  const savedCollapsed = localStorage.getItem(COLLAPSED_KEY) === 'true';
  applySidebarState(savedCollapsed);

  // Mark active nav item based on current page
  const currentPath = window.location.pathname.split('/').pop();
  document.querySelectorAll('.bw-sidebar-item').forEach(function (item) {
    const href = item.getAttribute('href');
    if (href && (href === currentPath || href.endsWith('/' + currentPath))) {
      item.classList.add('active');
    }
  });

  // Demo: Rollen-Switch
  const roleSelect = document.querySelector('#demo-role-select');
  const roleBadgeLabel = document.querySelector('.bw-role-badge-label');

  if (roleSelect && roleBadgeLabel) {
    roleSelect.addEventListener('change', function () {
      roleBadgeLabel.textContent = roleSelect.options[roleSelect.selectedIndex].text;
    });
  }

  // Tabs
  document.querySelectorAll('.bw-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      const tabGroup = tab.closest('.bw-tab-group') || tab.parentElement;
      const target = tab.getAttribute('data-tab');

      tabGroup.querySelectorAll('.bw-tab').forEach(function (t) {
        t.classList.remove('active');
      });
      tab.classList.add('active');

      if (target) {
        document.querySelectorAll('.bw-tab-panel').forEach(function (p) {
          p.classList.toggle('hidden', p.getAttribute('data-panel') !== target);
        });
      }
    });
  });

  // Modal open/close
  document.querySelectorAll('[data-modal-open]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const id = btn.getAttribute('data-modal-open');
      const modal = document.getElementById(id);
      if (modal) modal.classList.remove('hidden');
    });
  });

  document.querySelectorAll('[data-modal-close]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const overlay = btn.closest('.bw-modal-overlay');
      if (overlay) overlay.classList.add('hidden');
    });
  });

  document.querySelectorAll('.bw-modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

})();
