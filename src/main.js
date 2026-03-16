import './sass/style.scss';
import Lenis from 'lenis'

// Inicializamos Lenis con una configuración muy cinematográfica
const lenis = new Lenis({
  duration: 1.2, // Tiempo que tarda en frenar (más alto = más suave y "pesado")
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Curva de aceleración súper natural
  smoothWheel: true,
  wheelMultiplier: 1, // Sensibilidad de la rueda del ratón
})

// Esta función es el "motor" que hace que el scroll se actualice con los frames del monitor (60fps/120fps)
function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// ==========================================
// 1. LÓGICA DEL MENÚ MÓVIL (Hamburguesa)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Capturamos el checkbox invisible que controla el menú
  const navToggle = document.getElementById('nav-toggle');
  
  // Capturamos todos los enlaces dentro de la navegación
  const menuLinks = document.querySelectorAll('.menu a');

  // Verificamos que el checkbox exista en la página actual para evitar errores
  if (navToggle) {
    menuLinks.forEach(link => {
      link.addEventListener('click', () => {
        // Al hacer clic en un enlace, "desmarcamos" el checkbox
        // Esto hace que el CSS colapse el menú automáticamente
        navToggle.checked = false;
      });
    });
  }
});

// ==========================================
// 2. CONTROLES DEL REPRODUCTOR DE VÍDEO (Home)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const bgVideo = document.querySelector('.bg-video');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const muteBtn = document.getElementById('mute-btn');

  // Solo ejecutamos esto si estamos en la página que tiene el vídeo
  if (bgVideo && playPauseBtn && muteBtn) {
    
    // 🎬 Control de Play / Pausa
    playPauseBtn.addEventListener('click', (e) => {
      e.preventDefault(); // Evita que la página salte si es un enlace
      const icon = playPauseBtn.querySelector('i');
      
      if (bgVideo.paused) {
        bgVideo.play();
        icon.classList.remove('fa-play');
        icon.classList.add('fa-pause');
      } else {
        bgVideo.pause();
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
      }
    });

    // 🔊 Control de Sonido (Mute / Unmute)
    muteBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const icon = muteBtn.querySelector('i');
      
      if (bgVideo.muted) {
        bgVideo.muted = false;
        icon.classList.remove('fa-volume-xmark');
        icon.classList.add('fa-volume-high'); // Icono de sonido activo
      } else {
        bgVideo.muted = true;
        icon.classList.remove('fa-volume-high');
        icon.classList.add('fa-volume-xmark'); // Icono de mute
      }
    });
  }
});

// ==========================================
// 3. LÓGICA DEL CARRUSEL DE PELÍCULAS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Nuestra "Base de datos" de proyectos
  const slidesData = [
    {
      video: "/videos/entrada.mp4",
      poster: "/img/logo1.png",
      title: "CUMBRE SERENA",
      status: "CREANDO ILUSIÓN AUDIOVISUAL",
      btnText: "VER MÁS",
      link: "#manifesto"
    },
    {
      video: "/videos/rodaje_elramo.mp4", 
      poster: "/img/el-ramo-foto.jpg",
      title: "EL RAMO",
      status: "ESTRENO 15 DE MAYO", 
      btnText: "VER MÁS",
      link: "elramo.html"
    },
    {
      video: "/videos/trailer_carneycal.mp4", 
      poster: "/img/logo-dorado.png",
      title: "CARNE Y CAL",
      // 👉 AQUÍ AÑADIMOS LA RUTA DE TU LOGO EN PNG:
      titleImg: "/img/titulo_carneycal.png", 
      status: "PRÓXIMAMENTE...",
      btnText: "VER MÁS",
      link: "carneycal.html"
    }
  ];

  // 2. Capturamos los elementos del DOM
  const videoEl = document.querySelector('.bg-video');
  const sourceEl = document.querySelector('.bg-video source');
  const titleEl = document.querySelector('.movie-title');
  const statusEl = document.querySelector('.movie-status');
  const actionBtn = document.querySelector('.slider-actions .btn-action');
  
  const prevBtn = document.querySelector('.prev-arrow');
  const nextBtn = document.querySelector('.next-arrow');
  const dots = document.querySelectorAll('.slider-dots .dot');

  let currentIndex = 0;

  if (videoEl && prevBtn && nextBtn) {

    const updateSlide = (index) => {
      const slide = slidesData[index];

      // 👉 LÓGICA DEL TÍTULO: ¿Tiene logo en imagen o usamos texto?
      if (slide.titleImg) {
        titleEl.innerHTML = `<img src="${slide.titleImg}" alt="${slide.title}" class="movie-logo-img">`;
      } else {
        titleEl.textContent = slide.title;
      }

      // Cambiamos el resto de textos y enlaces
      statusEl.textContent = slide.status;
      actionBtn.textContent = slide.btnText;
      actionBtn.href = slide.link;

      // Cambiamos el vídeo
      sourceEl.src = slide.video;
      videoEl.poster = slide.poster;
      videoEl.load(); 
      videoEl.play().catch(e => console.log("Autoplay bloqueado"));

      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    };

    // Eventos (Flechas y Dots)
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex === slidesData.length - 1) ? 0 : currentIndex + 1;
      updateSlide(currentIndex);
    });

    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex === 0) ? slidesData.length - 1 : currentIndex - 1;
      updateSlide(currentIndex);
    });

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        currentIndex = index;
        updateSlide(currentIndex);
      });
    });
  }
});

// HONEY POT ==========================================

const contactForm = document.querySelector('#contact-form'); // Asegúrate de que tu form tenga este ID

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    const honeypot = document.querySelector('#website_url').value;
    
    // Si el tarro de miel tiene algo, es un bot.
    if (honeypot !== "") {
      console.warn("Bot detectado.");
      e.preventDefault(); // Bloqueamos el envío
      return false;
    }
    
    // Si está vacío, es un humano. El envío continúa.
  });
}