/* Fatma Ebrahem portfolio interactions
   Small, dependency-free: scroll progress, header behaviour,
   reveal-on-scroll, magnetic buttons, copy email. */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- scroll progress ---------- */
  var bar = document.querySelector('#progress span');
  var head = document.getElementById('head');
  var lastY = window.scrollY;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;

    if (bar) {
      var pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
      bar.style.width = pct.toFixed(2) + '%';
    }

    if (head) {
      head.classList.toggle('is-stuck', y > 16);
      var goingDown = y > lastY && y > 420;
      head.classList.toggle('is-hidden', goingDown);
    }

    lastY = y;
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ----------
     IntersectionObserver when it works, plus a plain scroll check as a
     safety net so content can never stay hidden. */
  var revealables = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealAll() {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
    revealables.length = 0;
  }

  function checkReveal() {
    if (!revealables.length) return;
    var vh = window.innerHeight || 800;
    for (var i = revealables.length - 1; i >= 0; i--) {
      var el = revealables[i];
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.92) {
        el.style.setProperty('--rd', '0s');
        el.classList.add('is-in');
        revealables.splice(i, 1);
      }
    }
  }

  if (reduce) {
    revealAll();
  } else {
    var raf = 0;
    var onScrollCheck = function () {
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = 0;
        checkReveal();
      });
    };

    window.addEventListener('scroll', onScrollCheck, { passive: true });
    window.addEventListener('resize', onScrollCheck);
    window.addEventListener('load', function () { checkReveal(); });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) checkReveal();
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealables.forEach(function (el) { io.observe(el); });
    }

    checkReveal();
  }

  /* ---------- last resort ----------
     If nothing has revealed after the page settles, the scroll check is not
     running for some reason, so show everything rather than risk hidden text. */
  window.addEventListener('load', function () {
    window.setTimeout(function () {
      if (!document.querySelector('.reveal.is-in')) revealAll();
    }, 2500);
  });

  /* ---------- magnetic buttons ---------- */
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('[data-magnetic]').forEach(function (el) {
      var strength = 6;
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        var dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.transform = 'translate(' + (dx * strength).toFixed(2) + 'px,' + (dy * strength).toFixed(2) + 'px)';
      });
      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
      });
    });
  }

  /* ---------- copy email ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('is-on');
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        resolve();
      } catch (err) {
        reject(err);
      } finally {
        document.body.removeChild(ta);
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';
      copyText(value).then(function () {
        showToast('Email copied');
      }).catch(function () {
        showToast(value);
      });
    });
  });
  document.documentElement.setAttribute('data-js-ready', '');
})();
