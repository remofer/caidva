/* ============================================
   CAIDVA - Main JavaScript
   FAQ accordion, mobile menu, accessibility
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- FAQ Accordion ---
  function updateFaqIcons() {
    document.querySelectorAll('.faq-item').forEach(function (item) {
      var minus = item.querySelector('.faq-icon-minus');
      var plus = item.querySelector('.faq-icon-plus');
      if (item.classList.contains('active')) {
        if (minus) minus.style.display = '';
        if (plus) plus.style.display = 'none';
      } else {
        if (minus) minus.style.display = 'none';
        if (plus) plus.style.display = '';
      }
    });
  }

  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    item.addEventListener('click', function () {
      var isActive = item.classList.contains('active');
      faqItems.forEach(function (i) { i.classList.remove('active'); });
      if (!isActive) {
        item.classList.add('active');
      }
      updateFaqIcons();
    });
  });
  updateFaqIcons();

  // --- Accessibility Toggle (Alto Contraste) ---
  var accessBtns = document.querySelectorAll('[data-toggle-contrast]');
  accessBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.body.classList.toggle('high-contrast');
    });
  });

  // --- Smooth Scroll for Nav Links ---
  var navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- Drawer Menu ---
  var menuBtn = document.querySelector('.btn-menu');
  var drawer = document.querySelector('.drawer');
  var backdrop = document.querySelector('.drawer-backdrop');
  var drawerClose = document.querySelector('.drawer-close');

  function openDrawer() {
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.classList.add('drawer-open');
    drawer.setAttribute('aria-hidden', 'false');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.classList.remove('drawer-open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', openDrawer);
    drawerClose.addEventListener('click', closeDrawer);
    backdrop.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  // --- Contact Form (prevent default, show alert) ---
  var form = document.querySelector('.formulario form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Gracias por tu mensaje. Te contactaremos pronto.');
      form.reset();
    });
  }

});
