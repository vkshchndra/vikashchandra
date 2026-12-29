// Vikash Chandra — Academic Portfolio Interactivity
(function () {
  'use strict';

  var html = document.documentElement;
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () {
          showToast(label + ' copied to clipboard');
        },
        function () {
          fallbackCopy(text, label);
        }
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label + ' copied to clipboard');
    } catch (e) {
      showToast('Copy failed — please copy manually');
    }
    document.body.removeChild(ta);
  }

  // ---------- Dynamic Year ----------
  var yearNow = document.getElementById('yearNow');
  if (yearNow) {
    yearNow.textContent = new Date().getFullYear();
  }

  // ---------- Theme Toggle ----------
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      try {
        localStorage.setItem('vc-theme', next);
      } catch (e) {}
    });
  }

  // ---------- Accent Color Picker ----------
  var accentToggle = document.getElementById('accentToggle');
  var accentMenu = document.getElementById('accentMenu');
  var swatchBtns = document.querySelectorAll('.swatch-btn');

  function syncActiveSwatch() {
    var current = html.getAttribute('data-accent') || 'teal';
    swatchBtns.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-accent') === current);
    });
  }
  syncActiveSwatch();

  function closeAccentMenu() {
    if (!accentMenu || !accentToggle) return;
    accentMenu.hidden = true;
    accentToggle.setAttribute('aria-expanded', 'false');
  }

  if (accentToggle && accentMenu) {
    accentToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var willOpen = accentMenu.hidden;
      accentMenu.hidden = !willOpen;
      accentToggle.setAttribute('aria-expanded', String(willOpen));
    });

    swatchBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var color = btn.getAttribute('data-accent') || 'teal';
        html.setAttribute('data-accent', color);
        try {
          localStorage.setItem('vc-accent', color);
        } catch (e) {}
        syncActiveSwatch();
        closeAccentMenu();
        showToast('Theme color updated to ' + color);
      });
    });

    document.addEventListener('click', function (e) {
      if (!accentMenu.hidden && !accentMenu.contains(e.target) && e.target !== accentToggle) {
        closeAccentMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !accentMenu.hidden) {
        closeAccentMenu();
      }
    });
  }

  // ---------- Mobile Menu ----------
  var menuToggle = document.getElementById('menuToggle');
  var siteNav = document.getElementById('siteNav');
  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Copy Email Button ----------
  var copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      var email = copyEmailBtn.getAttribute('data-email');
      if (email) copyText(email, 'Email');
    });
  }

  // ---------- Print Button ----------
  var printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  // ---------- Publications Filter & Search ----------
  var filterBtns = document.querySelectorAll('.filter-btn');
  var pubSearch = document.getElementById('pubSearch');
  var pubItems = document.querySelectorAll('#pubList .pub-item');
  var pubEmpty = document.getElementById('pubEmpty');
  var activeFilter = 'all';

  function applyPubFilters() {
    var query = pubSearch ? pubSearch.value.trim().toLowerCase() : '';
    var visibleCount = 0;

    pubItems.forEach(function (item) {
      var type = item.getAttribute('data-type');
      var keywords = (item.getAttribute('data-keywords') || '').toLowerCase();
      var matchesType = activeFilter === 'all' || type === activeFilter;
      var matchesQuery =
        !query ||
        item.textContent.toLowerCase().indexOf(query) !== -1 ||
        keywords.indexOf(query) !== -1;

      if (matchesType && matchesQuery) {
        item.hidden = false;
        visibleCount++;
      } else {
        item.hidden = true;
      }
    });

    if (pubEmpty) {
      pubEmpty.hidden = visibleCount > 0;
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      applyPubFilters();
    });
  });

  if (pubSearch) {
    pubSearch.addEventListener('input', applyPubFilters);
  }

  // ---------- BibTeX Modal ----------
  var bibModal = document.getElementById('bibModal');
  var bibCode = document.getElementById('bibCode');
  var closeBibModal = document.getElementById('closeBibModal');
  var dismissBibBtn = document.getElementById('dismissBibBtn');
  var copyBibBtn = document.getElementById('copyBibBtn');

  function openModal(bibText) {
    if (!bibModal || !bibCode) return;
    bibCode.textContent = bibText;
    bibModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!bibModal) return;
    bibModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.bib-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.pub-item');
      var bib = item ? item.getAttribute('data-bib') : '';
      if (bib) openModal(bib);
    });
  });

  if (closeBibModal) closeBibModal.addEventListener('click', closeModal);
  if (dismissBibBtn) dismissBibBtn.addEventListener('click', closeModal);
  if (copyBibBtn) {
    copyBibBtn.addEventListener('click', function () {
      if (bibCode && bibCode.textContent) {
        copyText(bibCode.textContent, 'BibTeX');
      }
    });
  }
  if (bibModal) {
    bibModal.addEventListener('click', function (e) {
      if (e.target === bibModal) closeModal();
    });
  }

  // ---------- Request CV Modal ----------
  var cvModal = document.getElementById('cvModal');
  var closeCvModal = document.getElementById('closeCvModal');
  var dismissCvBtn = document.getElementById('dismissCvBtn');
  var copyCvEmailBtn = document.getElementById('copyCvEmailBtn');

  function openCvModal() {
    if (!cvModal) return;
    cvModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCv() {
    if (!cvModal) return;
    cvModal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.js-request-cv').forEach(function (btn) {
    btn.addEventListener('click', openCvModal);
  });
  if (closeCvModal) closeCvModal.addEventListener('click', closeCv);
  if (dismissCvBtn) dismissCvBtn.addEventListener('click', closeCv);
  if (copyCvEmailBtn) {
    copyCvEmailBtn.addEventListener('click', function () {
      copyText('vikashchandra1720@gmail.com', 'Email');
    });
  }
  if (cvModal) {
    cvModal.addEventListener('click', function (e) {
      if (e.target === cvModal) closeCv();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (bibModal && !bibModal.hidden) closeModal();
      if (cvModal && !cvModal.hidden) closeCv();
    }
  });

  // ---------- Scroll Reveal ----------
  var revealEls = document.querySelectorAll('.reveal');
  function revealInView() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    revealEls.forEach(function (el) {
      if (el.classList.contains('visible')) return;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh + 40) {
        el.classList.add('visible');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '0px 0px -10px 0px' }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
  revealInView();
  window.addEventListener('scroll', revealInView, { passive: true });

  // ---------- Active Nav Scroll-Spy ----------
  var navLinks = document.querySelectorAll('.site-nav .nav-link');
  var sections = document.querySelectorAll('main .section[id]');

  function updateActiveNav() {
    var nearBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60;
    var scrollPos = window.scrollY + 140;
    var currentId = sections.length ? sections[0].id : '';

    if (nearBottom && sections.length) {
      currentId = sections[sections.length - 1].id;
    } else {
      sections.forEach(function (sec) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });
    }

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      if (href === '#' + currentId) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
})();
