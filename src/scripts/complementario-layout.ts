const STORAGE_KEY = 'complementario-sidebar-collapsed';
const MOBILE_BREAKPOINT = 768;

function isMobile(): boolean {
  return window.innerWidth <= MOBILE_BREAKPOINT;
}

function getSidebar() {
  return document.getElementById('complementario-sidebar');
}

function getOverlay() {
  return document.getElementById('complementario-sidebar-overlay');
}

function setSidebarCollapsed(collapsed: boolean, persist = true) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);

  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  collapseBtn?.setAttribute('aria-expanded', String(!collapsed));
  collapseBtn?.setAttribute(
    'aria-label',
    collapsed ? 'Mostrar menú lateral' : 'Ocultar menú lateral'
  );

  const reopenTab = document.getElementById('complementario-sidebar-reopen');
  if (reopenTab) {
    reopenTab.hidden = !collapsed || isMobile();
  }

  if (persist && !isMobile()) {
    localStorage.setItem(STORAGE_KEY, collapsed ? 'true' : 'false');
  }
}

function isSidebarCollapsed(): boolean {
  return document.body.classList.contains('sidebar-collapsed');
}

function openMobileSidebar() {
  const sidebar = getSidebar();
  const overlay = getOverlay();
  const menuBtn = document.getElementById('complementario-sidebar-toggle');

  if (!sidebar || !overlay) return;

  sidebar.classList.add('is-open');
  overlay.hidden = false;
  overlay.classList.add('is-visible');
  overlay.setAttribute('aria-hidden', 'false');
  menuBtn?.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileSidebar() {
  const sidebar = getSidebar();
  const overlay = getOverlay();
  const menuBtn = document.getElementById('complementario-sidebar-toggle');

  if (!sidebar || !overlay) return;

  sidebar.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  menuBtn?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function toggleSidebarCollapse() {
  if (isMobile()) {
    const sidebar = getSidebar();
    if (sidebar?.classList.contains('is-open')) {
      closeMobileSidebar();
    } else {
      openMobileSidebar();
    }
    return;
  }

  setSidebarCollapsed(!isSidebarCollapsed());
}

function restoreSidebarPreference() {
  if (isMobile()) {
    document.body.classList.remove('sidebar-collapsed');
    return;
  }

  const stored = localStorage.getItem(STORAGE_KEY) === 'true';
  setSidebarCollapsed(stored, false);
}

function bindControls() {
  const menuBtn = document.getElementById('complementario-sidebar-toggle');
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const closeBtn = document.getElementById('complementario-sidebar-close');
  const overlay = getOverlay();
  const reopenTab = document.getElementById('complementario-sidebar-reopen');
  const sidebar = getSidebar();

  menuBtn?.addEventListener('click', openMobileSidebar);
  collapseBtn?.addEventListener('click', toggleSidebarCollapse);
  closeBtn?.addEventListener('click', () => {
    if (isMobile()) closeMobileSidebar();
    else setSidebarCollapsed(true);
  });
  overlay?.addEventListener('click', closeMobileSidebar);
  reopenTab?.addEventListener('click', () => setSidebarCollapsed(false));

  sidebar?.querySelectorAll('.sidebar-nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      if (isMobile()) closeMobileSidebar();
    });
  });
}

function bindGlobalKeys() {
  document.addEventListener('keydown', (e) => {
    const sidebar = getSidebar();

    if (e.key === 'Escape') {
      if (sidebar?.classList.contains('is-open')) {
        closeMobileSidebar();
        return;
      }
      if (!isMobile() && !isSidebarCollapsed()) {
        setSidebarCollapsed(true);
      }
    }
  });
}

function bindResize() {
  let wasMobile = isMobile();

  window.addEventListener('resize', () => {
    const nowMobile = isMobile();

    if (nowMobile && !wasMobile) {
      setSidebarCollapsed(false, false);
      closeMobileSidebar();
    }

    if (!nowMobile && wasMobile) {
      closeMobileSidebar();
      restoreSidebarPreference();
    }

    wasMobile = nowMobile;

    const reopenTab = document.getElementById('complementario-sidebar-reopen');
    if (reopenTab) {
      reopenTab.hidden = isMobile() || !isSidebarCollapsed();
    }
  });
}

function scrollActiveSidebarLinkIntoView() {
  const sidebar = getSidebar();
  if (!sidebar) return;
  const active = sidebar.querySelector('.sidebar-nav__link--active');
  active?.scrollIntoView({ block: 'nearest' });
}

function bindSidebarBranches() {
  const sidebar = document.getElementById('complementario-sidebar');
  if (!sidebar) return;

  if (!sidebar.dataset.branchesBound) {
    sidebar.dataset.branchesBound = 'true';

    sidebar.addEventListener('click', (e) => {
      const link = (e.target as HTMLElement).closest('.sidebar-nav__link--branch');
      if (link) e.stopPropagation();
    });

    document.getElementById('complementario-sidebar-expand-all')?.addEventListener('click', () => {
      sidebar.querySelectorAll('.sidebar-nav__branch').forEach((el) => {
        (el as HTMLDetailsElement).open = true;
      });
    });

    document.getElementById('complementario-sidebar-collapse-all')?.addEventListener('click', () => {
      sidebar.querySelectorAll('.sidebar-nav__branch').forEach((el) => {
        (el as HTMLDetailsElement).open = false;
      });
    });
  }
}

let initialized = false;

export function initComplementarioLayout() {
  restoreSidebarPreference();
  bindSidebarBranches();
  scrollActiveSidebarLinkIntoView();

  if (!initialized) {
    bindControls();
    bindGlobalKeys();
    bindResize();
    initialized = true;
  }
}

initComplementarioLayout();
document.addEventListener('astro:page-load', initComplementarioLayout);
