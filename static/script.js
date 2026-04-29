// ===== LANGUAGE TOGGLE =====
(function() {
  const STORAGE_KEY = 'derelaw_lang';
  const DEFAULT_LANG = 'en';

  function getStoredLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  function setStoredLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
  }

  function applyLanguage(lang) {
    document.body.classList.remove('lang-en', 'lang-fr');
    document.body.classList.add('lang-' + lang);
    
    // Update toggle buttons
    document.querySelectorAll('.lang-toggle__btn').forEach(function(btn) {
      btn.classList.remove('lang-toggle__btn--active');
      if (btn.dataset.lang === lang) {
        btn.classList.add('lang-toggle__btn--active');
      }
    });
  }

  function initLanguageToggle() {
    var currentLang = getStoredLang();
    applyLanguage(currentLang);

    document.querySelectorAll('.lang-toggle__btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var lang = this.dataset.lang;
        setStoredLang(lang);
        applyLanguage(lang);
      });
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLanguageToggle);
  } else {
    initLanguageToggle();
  }
})();


// ===== MOBILE NAV =====
(function() {
  function initMobileNav() {
    var hamburger = document.querySelector('.hamburger');
    var mobileNav = document.querySelector('.mobile-nav');
    var closeBtn = document.querySelector('.mobile-nav__close');
    
    if (!hamburger || !mobileNav) {
      return;
    }

    function openNav() {
      mobileNav.classList.add('active');
      hamburger.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeNav() {
      mobileNav.classList.remove('active');
      hamburger.classList.remove('active');
      document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function() {
      if (mobileNav.classList.contains('active')) {
        closeNav();
      } else {
        openNav();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeNav);
    }

    // Close on escape key
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        closeNav();
      }
    });

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', closeNav);
    });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMobileNav);
  } else {
    initMobileNav();
  }
})();


// ===== HEADER SCROLL EFFECT =====
(function() {
  function initHeaderScroll() {
    var header = document.querySelector('.header');
    
    if (!header) {
      return;
    }

    var lastScroll = 0;

    window.addEventListener('scroll', function() {
      var currentScroll = window.pageYOffset;
      
      if (currentScroll > 50) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
      
      lastScroll = currentScroll;
    }, { passive: true });
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeaderScroll);
  } else {
    initHeaderScroll();
  }
})();