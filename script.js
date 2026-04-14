// script.js - Versión final corregida

const textElement   = document.getElementById('confessionText');
const step1         = document.getElementById('step1');
const step2         = document.getElementById('step2');
const step3         = document.getElementById('step3');
const yesBtn        = document.getElementById('yesBtn');
const noBtn         = document.getElementById('noBtn');
const continueBtn   = document.getElementById('continueBtn');
const audio         = document.getElementById('loveSong');
const modal         = document.getElementById('celebrationModal');
const closeModal    = document.getElementById('closeModal');

const fullText = `Desde el día que te conocí supe que eras diferente. 
Tu forma de sonreír, tu manera de hablar, la luz que desprendes… 
me robaste el aliento y el corazón sin darte cuenta.

Cada día que pasa pienso más en ti, sueño contigo y me doy cuenta 
de que no quiero seguir ni un solo día más sin tenerte a mi lado.

Eres mi paz, mi alegría, 
mi tranquilidad, mi lugar seguro
SIMPLEMENTE ERES TODO PARA MÍ.

Por eso hoy quiero preguntarte algo muy importante…`;

let i = 0;
let typing = true;

function typeWriter() {
  if (i < fullText.length && typing) {
    textElement.innerHTML += fullText.charAt(i);
    i++;
    setTimeout(typeWriter, 55);
  } 
  else if (typing) {
    typing = false;

    // Paso 2: Mostrar botón "¿Quieres leer más?" después de terminar el texto
    setTimeout(() => {
      step2.classList.remove('hidden');
      step2.style.opacity = '0';
      step2.style.transform = 'translateY(30px)';
      step2.offsetHeight;
      step2.style.transition = 'all 0.9s ease-out';
      step2.style.opacity = '1';
      step2.style.transform = 'translateY(0)';
    }, 1200);
  }
}

// Paso 2 → Paso 3
continueBtn.addEventListener('click', () => {
  step2.style.opacity = '0';
  step2.style.transform = 'translateY(20px)';

  setTimeout(() => {
    step2.classList.add('hidden');

    // Mostrar Paso 3: La propuesta
    step3.classList.remove('hidden');
    step3.style.opacity = '0';
    step3.style.transform = 'translateY(40px)';
    step3.offsetHeight;
    step3.style.transition = 'all 1.1s ease-out';
    step3.style.opacity = '1';
    step3.style.transform = 'translateY(0)';

    audio.volume = 0.35;
    audio.play().catch(() => {});
  }, 700);
});

// Botón "No" que escapa
function moveNoButton() {
  const buttonWidth = noBtn.offsetWidth || 180;
  const buttonHeight = noBtn.offsetHeight || 60;

  const maxX = window.innerWidth - buttonWidth - 40;
  const maxY = window.innerHeight - buttonHeight - 140;

  const randomX = Math.max(20, Math.floor(Math.random() * maxX));
  const randomY = Math.max(100, Math.floor(Math.random() * maxY));

  noBtn.style.position = 'fixed';
  noBtn.style.left = randomX + 'px';
  noBtn.style.top  = randomY + 'px';
  noBtn.style.transition = 'all 0.4s ease-out';
  noBtn.style.transform = `scale(1.12) rotate(${Math.random() * 14 - 7}deg)`;
  
  setTimeout(() => {
    noBtn.style.transform = 'scale(1) rotate(0deg)';
  }, 400);
}

noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('mouseover', moveNoButton);
noBtn.addEventListener('touchstart', (e) => {
  e.preventDefault();
  moveNoButton();
});
noBtn.addEventListener('click', (e) => {
  e.preventDefault();
  moveNoButton();
});

// Paso 3 → Paso 4 (Sí, acepto)
yesBtn.addEventListener('click', () => {
  modal.classList.add('active');
  audio.pause();
});

closeModal.addEventListener('click', () => {
  modal.classList.remove('active');
  setTimeout(() => {
    alert("Ahora eres oficialmente MI NOVIA para siempre 💙");
  }, 700);
});

// Inicialización
window.addEventListener('load', () => {
  // Aseguramos que solo se vea el Paso 1 al inicio
  step2.classList.add('hidden');
  step3.classList.add('hidden');

  document.querySelectorAll('.float').forEach(el => {
    el.style.left = Math.random() * 95 + '%';
    el.style.animationDelay = Math.random() * -35 + 's';
  });

  typeWriter();   // Inicia el Paso 1
});

window.addEventListener('resize', () => {
  if (noBtn.style.position === 'fixed') moveNoButton();
});