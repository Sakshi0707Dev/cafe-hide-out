// Mobile nav
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const navOverlay = document.getElementById('navOverlay');

  function toggleNav() {
    mobileNav.classList.toggle('open');
    navOverlay.classList.toggle('open');
  }
  hamburger.addEventListener('click', toggleNav);
  navOverlay.addEventListener('click', toggleNav);
  document.querySelectorAll('.mob-link').forEach(link => {
    link.addEventListener('click', toggleNav);
  });

  // Menu tabs
  document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.menu-cat').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('cat-' + tab.dataset.cat).classList.add('active');
    });
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));

  // Coffee type switcher
  document.querySelectorAll('.coffee-type-item').forEach(item => {
    item.addEventListener('click', () => {
      document.querySelectorAll('.coffee-type-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // Nav scroll effect
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(10,7,5,0.97)';
      nav.style.backdropFilter = 'blur(12px)';
      nav.style.borderBottom = '1px solid rgba(200,146,42,0.1)';
    } else {
      nav.style.background = 'linear-gradient(to bottom, rgba(10,7,5,0.95) 0%, transparent 100%)';
      nav.style.backdropFilter = 'blur(2px)';
      nav.style.borderBottom = 'none';
    }
  });

  // Add to menu
  document.querySelectorAll('.btn-add').forEach(btn => {
    btn.addEventListener('click', function() {
      this.textContent = '✓';
      this.style.background = 'var(--gold)';
      this.style.color = 'var(--black)';
      setTimeout(() => {
        this.textContent = '+';
        this.style.background = '';
        this.style.color = '';
      }, 1500);
    });
  });
document.getElementById('btn-explore-menu')?.addEventListener('click', function() {
  document.getElementById('menu').scrollIntoView({behavior:'smooth'});
});
document.getElementById('btn-our-story')?.addEventListener('click', function() {
  document.getElementById('story').scrollIntoView({behavior:'smooth'});
});