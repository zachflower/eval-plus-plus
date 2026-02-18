/* ================================================================
   eval++ — app.js
   Interactivity: tabs, copy buttons, result comment Easter egg
   ================================================================ */

(function () {
  'use strict';

  // ── Tabs ──────────────────────────────────────────────────────
  document.querySelectorAll('.tab-bar').forEach(function (bar) {
    bar.addEventListener('click', function (e) {
      const btn = e.target.closest('.tab');
      if (!btn) return;

      const tabName = btn.dataset.tab;
      const container = bar.closest('.tabs-container');

      // Update buttons
      bar.querySelectorAll('.tab').forEach(function (t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Update panels
      container.querySelectorAll('.tab-panel').forEach(function (panel) {
        panel.classList.remove('active');
      });
      const target = container.querySelector('#tab-' + tabName);
      if (target) target.classList.add('active');
    });
  });

  // ── Copy Buttons ──────────────────────────────────────────────
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const text = btn.dataset.code
        // HTML entity decode for the data-code attribute
        ? btn.dataset.code
            .replace(/&#10;/g, '\n')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&grave;/g, '`')
        : btn.closest('.code-block').querySelector('pre').innerText;

      navigator.clipboard.writeText(text).then(function () {
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1800);
      }).catch(function () {
        // Fallback for browsers without clipboard API
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);

        const original = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove('copied');
        }, 1800);
      });
    });
  });

  // ── Hero result comment Easter egg ────────────────────────────
  // Cycle between plausible and implausible results to underline
  // the non-deterministic nature of the whole thing.
  const resultComment = document.getElementById('result-comment');
  if (resultComment) {
    const variants = [
      '// → "4"  (this time)',
      '// → "4"  (probably)',
      '// → "5"  (close enough)',
      '// → "4"  (we got lucky)',
      '// → "4.0"  (technically correct)',
      '// → "four"  (ask the model nicely)',
      '// → "yes"  (it was having a moment)',
      '// → "4"  (verified by cloud)',
      '// → "4"  (billed to your account)',
      '// → "2 + 2"  (the model is trolling you)',
    ];
    let idx = 0;

    function cycleResult() {
      idx = (idx + 1) % variants.length;
      resultComment.style.opacity = '0';
      resultComment.style.transition = 'opacity 0.3s';
      setTimeout(function () {
        resultComment.textContent = variants[idx];
        resultComment.style.opacity = '1';
      }, 300);
    }

    // Cycle every 3 seconds after a 2-second initial delay
    setTimeout(function () {
      setInterval(cycleResult, 3000);
    }, 2000);
  }

  // ── Smooth nav link active state on scroll ────────────────────
  const sections = document.querySelectorAll('section[id], header[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = '#' + entry.target.id;
            navLinks.forEach(function (link) {
              link.style.color = link.getAttribute('href') === id
                ? 'var(--text)'
                : '';
            });
          }
        });
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach(function (s) { observer.observe(s); });
  }

  // ── Nav shrink on scroll ──────────────────────────────────────
  const nav = document.querySelector('.nav');
  if (nav) {
    let lastY = 0;
    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      if (y > 80) {
        nav.style.boxShadow = '0 1px 0 rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.3)';
      } else {
        nav.style.boxShadow = '';
      }
      lastY = y;
    }, { passive: true });
  }
})();
