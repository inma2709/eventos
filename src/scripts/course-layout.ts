const STORAGE_KEY = 'course-sidebar-collapsed';
const MOBILE_BREAKPOINT = 768;

function isMobile(): boolean {
  return window.innerWidth <= MOBILE_BREAKPOINT;
}

function getSidebar() {
  return document.getElementById('course-sidebar');
}

function getOverlay() {
  return document.getElementById('sidebar-overlay');
}

function setSidebarCollapsed(collapsed: boolean, persist = true) {
  document.body.classList.toggle('sidebar-collapsed', collapsed);

  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  collapseBtn?.setAttribute('aria-expanded', String(!collapsed));
  collapseBtn?.setAttribute(
    'aria-label',
    collapsed ? 'Mostrar menú lateral' : 'Ocultar menú lateral'
  );

  const reopenTab = document.getElementById('sidebar-reopen');
  if (reopenTab) {
    reopenTab.hidden = !collapsed || isMobile() || document.body.classList.contains('presentation-mode');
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
  const menuBtn = document.getElementById('sidebar-toggle');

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
  const menuBtn = document.getElementById('sidebar-toggle');

  if (!sidebar || !overlay) return;

  sidebar.classList.remove('is-open');
  overlay.classList.remove('is-visible');
  overlay.hidden = true;
  overlay.setAttribute('aria-hidden', 'true');
  menuBtn?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function toggleSidebarCollapse() {
  if (document.body.classList.contains('presentation-mode')) return;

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

function enterPresentationMode() {
  closeMobileSidebar();
  document.body.classList.add('presentation-mode');

  const exitBtn = document.getElementById('exit-presentation');
  exitBtn?.removeAttribute('hidden');

  const presentationBtn = document.getElementById('presentation-toggle');
  presentationBtn?.setAttribute('aria-pressed', 'true');

  const reopenTab = document.getElementById('sidebar-reopen');
  if (reopenTab) reopenTab.hidden = true;

  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {
      /* El modo proyección funciona sin fullscreen nativo */
    });
  }
}

function exitPresentationMode() {
  document.body.classList.remove('presentation-mode');

  const exitBtn = document.getElementById('exit-presentation');
  exitBtn?.setAttribute('hidden', '');

  const presentationBtn = document.getElementById('presentation-toggle');
  presentationBtn?.setAttribute('aria-pressed', 'false');

  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }

  if (!isMobile() && isSidebarCollapsed()) {
    const reopenTab = document.getElementById('sidebar-reopen');
    if (reopenTab) reopenTab.hidden = false;
  }
}

function togglePresentationMode() {
  if (document.body.classList.contains('presentation-mode')) {
    exitPresentationMode();
  } else {
    enterPresentationMode();
  }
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
  const menuBtn = document.getElementById('sidebar-toggle');
  const collapseBtn = document.getElementById('sidebar-collapse-btn');
  const closeBtn = document.getElementById('sidebar-close');
  const overlay = getOverlay();
  const presentationBtn = document.getElementById('presentation-toggle');
  const exitBtn = document.getElementById('exit-presentation');
  const reopenTab = document.getElementById('sidebar-reopen');
  const sidebar = getSidebar();

  menuBtn?.addEventListener('click', openMobileSidebar);
  collapseBtn?.addEventListener('click', toggleSidebarCollapse);
  closeBtn?.addEventListener('click', () => {
    if (isMobile()) closeMobileSidebar();
    else setSidebarCollapsed(true);
  });
  overlay?.addEventListener('click', closeMobileSidebar);
  presentationBtn?.addEventListener('click', togglePresentationMode);
  exitBtn?.addEventListener('click', exitPresentationMode);
  reopenTab?.addEventListener('click', () => setSidebarCollapsed(false));

  sidebar?.querySelectorAll('.sidebar__link').forEach((link) => {
    link.addEventListener('click', () => {
      if (isMobile()) closeMobileSidebar();
    });
  });
}

function bindGlobalKeys() {
  document.addEventListener('keydown', (e) => {
    const sidebar = getSidebar();

    if (e.key === 'Escape') {
      if (document.body.classList.contains('presentation-mode')) {
        exitPresentationMode();
        return;
      }
      if (sidebar?.classList.contains('is-open')) {
        closeMobileSidebar();
        return;
      }
      if (!isMobile() && !isSidebarCollapsed()) {
        setSidebarCollapsed(true);
      }
    }

    if (e.key === 'f' && (e.ctrlKey || e.metaKey) && e.shiftKey) {
      e.preventDefault();
      togglePresentationMode();
    }
  });

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && document.body.classList.contains('presentation-mode')) {
      exitPresentationMode();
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

    const reopenTab = document.getElementById('sidebar-reopen');
    if (reopenTab) {
      reopenTab.hidden =
        isMobile() ||
        !isSidebarCollapsed() ||
        document.body.classList.contains('presentation-mode');
    }
  });
}

function bindSidebarBranches() {
  const sidebar = document.getElementById('course-sidebar');
  if (!sidebar) return;

  if (!sidebar.dataset.branchesBound) {
    sidebar.dataset.branchesBound = 'true';

    sidebar.addEventListener('click', (e) => {
      const link = (e.target as HTMLElement).closest('.sidebar-nav__link--branch');
      if (link) e.stopPropagation();
    });

    document.getElementById('sidebar-expand-all')?.addEventListener('click', () => {
      sidebar.querySelectorAll('.sidebar-nav__branch').forEach((el) => {
        (el as HTMLDetailsElement).open = true;
      });
    });

    document.getElementById('sidebar-collapse-all')?.addEventListener('click', () => {
      sidebar.querySelectorAll('.sidebar-nav__branch').forEach((el) => {
        (el as HTMLDetailsElement).open = false;
      });
    });
  }
}

let initialized = false;

export function initCourseLayout() {
  restoreSidebarPreference();
  bindSidebarBranches();

  if (!initialized) {
    bindControls();
    bindGlobalKeys();
    bindResize();
    initialized = true;
  }
}

initCourseLayout();
document.addEventListener('astro:page-load', initCourseLayout);
