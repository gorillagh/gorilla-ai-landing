// Vanilla JS theme toggle & mobile menu — event delegation survives React hydration
(function () {
  // Apply saved theme immediately (before DOMContentLoaded) to avoid flash
  var saved = localStorage.getItem('gorilla-theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  }

  // Event delegation on document — listeners survive React hydration replacing DOM nodes
  document.addEventListener('click', function (e) {
    // Theme toggle
    var toggleBtn = e.target.closest('[data-theme-toggle]');
    if (toggleBtn) {
      e.preventDefault();
      e.stopPropagation();
      var isDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('gorilla-theme', isDark ? 'dark' : 'light');
      window.dispatchEvent(new CustomEvent('theme-changed', { detail: { theme: isDark ? 'dark' : 'light' } }));
      return;
    }

    // Mobile menu toggle
    var menuBtn = e.target.closest('[data-mobile-menu]');
    if (menuBtn) {
      var mobileNav = document.querySelector('[data-mobile-nav]');
      if (mobileNav) {
        var isOpen = mobileNav.style.display !== 'none';
        mobileNav.style.display = isOpen ? 'none' : 'flex';
        menuBtn.textContent = isOpen ? '\u2630' : '\u2715';
        window.dispatchEvent(new CustomEvent('menu-changed', { detail: { open: !isOpen } }));
      }
      return;
    }

    // Close mobile menu when nav link clicked
    var navLink = e.target.closest('[data-mobile-nav] a');
    if (navLink) {
      var nav = document.querySelector('[data-mobile-nav]');
      var btn = document.querySelector('[data-mobile-menu]');
      if (nav && btn) {
        nav.style.display = 'none';
        btn.textContent = '\u2630';
        window.dispatchEvent(new CustomEvent('menu-changed', { detail: { open: false } }));
      }
    }
  });

  // Hide mobile nav on initial load
  document.addEventListener('DOMContentLoaded', function () {
    var mobileNav = document.querySelector('[data-mobile-nav]');
    if (mobileNav) {
      mobileNav.style.display = 'none';
    }
  });
})();
