// Vanilla JS theme toggle & mobile menu — works independently of React hydration
(function () {
  // Apply saved theme immediately (before DOMContentLoaded) to avoid flash
  var saved = localStorage.getItem('gorilla-theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Theme toggle
    var toggleBtn = document.querySelector('[data-theme-toggle]');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('gorilla-theme', isDark ? 'dark' : 'light');
        // Dispatch custom event so React can sync icon
        window.dispatchEvent(new CustomEvent('theme-changed', { detail: { theme: isDark ? 'dark' : 'light' } }));
      });
    }

    // Mobile menu toggle
    var menuBtn = document.querySelector('[data-mobile-menu]');
    var mobileNav = document.querySelector('[data-mobile-nav]');
    if (menuBtn && mobileNav) {
      mobileNav.style.display = 'none';
      menuBtn.addEventListener('click', function () {
        var isOpen = mobileNav.style.display !== 'none';
        mobileNav.style.display = isOpen ? 'none' : 'flex';
        menuBtn.textContent = isOpen ? '\u2630' : '\u2715';
        window.dispatchEvent(new CustomEvent('menu-changed', { detail: { open: !isOpen } }));
      });

      // Close mobile menu when a nav link is clicked
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileNav.style.display = 'none';
          menuBtn.textContent = '\u2630';
          window.dispatchEvent(new CustomEvent('menu-changed', { detail: { open: false } }));
        });
      });
    }
  });
})();
