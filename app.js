// ===== Initialize Lucide Icons =====
document.addEventListener('DOMContentLoaded', function () {
  lucide.createIcons();

  // Set date
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' };
  const el = document.getElementById('currentDate');
  if (el) el.textContent = now.toLocaleDateString('es-MX', options);

  // Animate stock bars on load
  document.querySelectorAll('.stock-fill').forEach(bar => {
    const w = bar.style.getPropertyValue('--w');
    bar.style.setProperty('--w', '0%');
    setTimeout(() => bar.style.setProperty('--w', w), 100);
  });

  // Animate KPI values
  document.querySelectorAll('.kpi-val').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => {
      el.style.transition = 'all 0.6s cubic-bezier(0.22,1,0.36,1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 200);
  });

  // Keyboard shortcut ⌘K for search
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      document.getElementById('globalSearch').focus();
    }
  });
});

// ===== Navigation =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item[data-page]').forEach(n => n.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  const nav = document.querySelector('[data-page="' + pageId + '"]');
  if (page) page.classList.add('active');
  if (nav) nav.classList.add('active');

  // Update breadcrumb
  const breadcrumbNames = {
    'dashboard': 'Dashboard',
    'bascula': 'Báscula y Recepción',
    'catalogo': 'Catálogo',
    'recetas': 'Recetas (BoM)',
    'almacen-planta': 'Almacén Planta (MP)',
    'almacen-comercial': 'Almacén Comercial',
    'produccion': 'Producción de Planta',
    'avance': 'Avances B2B',
    'proveedores': 'Proveedores / Agricultores',
    'costeos': 'Costeo y Rentabilidad Industriales',
    'reportes': 'Reportes',
    'clientes': 'Clientes',
    'compras': 'Órdenes de Compra'
  };
  const bc = document.getElementById('bcCurrent');
  if (bc) bc.textContent = breadcrumbNames[pageId] || pageId;

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');

  // Re-init icons for new page
  lucide.createIcons();
}

// ===== Sidebar =====
function toggleSidebar() {
  document.body.classList.toggle('sidebar-collapsed');
}

// Click outside sidebar to close on mobile
document.addEventListener('click', function (e) {
  const sidebar = document.getElementById('sidebar');
  if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !e.target.closest('.hamburger')) {
    sidebar.classList.remove('open');
  }
});

// ===== Tabs =====
function switchTab(e, tabId) {
  const bar = e.target.closest('.tab-bar');
  bar.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
  e.target.closest('.tab-btn').classList.add('active');
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(tabId);
  if (panel) {
    panel.classList.add('active');
    // Animate stock bars when tab becomes visible
    panel.querySelectorAll('.stock-fill').forEach(bar => {
      const w = bar.style.getPropertyValue('--w');
      bar.style.setProperty('--w', '0%');
      setTimeout(() => bar.style.setProperty('--w', w), 50);
    });
  }
}

// ===== Modals =====
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('visible');
    document.body.style.overflow = 'hidden';
    lucide.createIcons();
  }
}
function closeModal(e, id) {
  if (e.target === e.currentTarget) closeModalDirect(id);
}
function closeModalDirect(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('visible');
    document.body.style.overflow = '';
  }
}

// ESC to close modals
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-backdrop.visible').forEach(m => {
      m.classList.remove('visible');
    });
    document.body.style.overflow = '';
  }
});
