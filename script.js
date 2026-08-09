// Lucia — Portfolio interactions

document.addEventListener('DOMContentLoaded', () => {

  // Current year in footer
  const year = new Date().getFullYear();
  const yearFooter = document.getElementById('year-footer');
  if (yearFooter) yearFooter.textContent = `© ${year} Lucía Bassetti-Blum`;

  // Work page: swap the hero image on row hover
  const workRows = document.querySelectorAll('.work-list-row');
  const workImg = document.querySelector('.work-image-box img');
  if (workRows.length && workImg) {
    workRows.forEach(row => {
      row.addEventListener('mouseenter', () => {
        const src = row.getAttribute('data-image');
        const alt = row.getAttribute('data-alt') || '';
        if (!src || workImg.getAttribute('src') === src) return;
        workImg.classList.add('fade');
        setTimeout(() => {
          workImg.setAttribute('src', src);
          workImg.setAttribute('alt', alt);
          workImg.classList.remove('fade');
        }, 150);
      });
    });
  }

  // Home page: force-start any looping background videos (belt-and-suspenders
  // for browsers that don't honor the autoplay attribute on local files)
  document.querySelectorAll('.pillar-card-img video').forEach(video => {
    video.muted = true;
    const tryPlay = () => video.play().catch(() => {});
    tryPlay();
    video.addEventListener('loadeddata', tryPlay);
  });

  // Home page: highlight the active pillar in the sub-nav as you scroll
  const pillarSections = document.querySelectorAll('.pillar[id]');
  const pillarLinks = document.querySelectorAll('.subnav a[data-pillar]');
  if (pillarSections.length && pillarLinks.length) {
    const pillarObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          pillarLinks.forEach(link => {
            link.classList.toggle('current', link.getAttribute('data-pillar') === entry.target.id);
          });
        }
      });
    }, { threshold: 0, rootMargin: '-40% 0px -55% 0px' });
    pillarSections.forEach(section => pillarObserver.observe(section));
  }

  // Scroll-reveal animation
  const revealEls = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  revealEls.forEach(el => observer.observe(el));
});
