// Efecto suave al hacer scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Mostrar animaciones de entrada al hacer scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .about, .testimonial, .video').forEach(section => {
  section.classList.add('invisible');
  observer.observe(section);
});

// Clases de animación
const style = document.createElement('style');
style.textContent = `
.invisible {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s ease-out;
}
.visible {
  opacity: 1;
  transform: translateY(0);
}
`;
document.head.appendChild(style);

// Efecto de ocultar el header al hacer scroll hacia abajo
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // Scroll hacia abajo - ocultar header
    header.style.top = '-250px';  // ajusta el valor al alto del header
  } else {
    // Scroll hacia arriba - mostrar header
    header.style.top = '0';
  }
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // Evitar negativo
});

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  menuToggle.classList.toggle('active');
});
