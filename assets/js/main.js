/**
 * MR Legal Solutions — Core Interactive Behaviors
 * Includes: Dynamic Copyright Year, Back-to-Top, Scroll Reveal,
 * Practice Area Read More Accordion, Smooth Scroll
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Copyright Year
  const yearEls = document.querySelectorAll('.current-year');
  const currentYear = new Date().getFullYear();
  yearEls.forEach((el) => {
    el.textContent = currentYear;
  });

  // 2. Back-to-Top Button
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      if (window.scrollY > 360) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Practice Area "Read More" Interactive Toggle
  const readMoreButtons = document.querySelectorAll('.js-read-more');
  readMoreButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const detailPanel = document.getElementById(targetId);
      if (!detailPanel) return;

      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!isExpanded));
      detailPanel.classList.toggle('open');

      const labelSpan = btn.querySelector('span');
      const icon = btn.querySelector('i');
      if (labelSpan) {
        labelSpan.textContent = isExpanded ? 'Read More' : 'Show Less';
      }
      if (icon) {
        icon.className = isExpanded ? 'fa-solid fa-arrow-right' : 'fa-solid fa-chevron-up';
      }
    });
  });

  // 4. Subtle Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('revealed'));
  }
});
