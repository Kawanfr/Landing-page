// Validação segura dos elementos do DOM
const textElement = document.getElementById('dynamic-text');
const cursorElement = document.querySelector('.cursor');

if (!textElement || !cursorElement) {
    console.error('Erro: Elementos necessários não encontrados no DOM');
    throw new Error('Elementos #dynamic-text ou .cursor não encontrados');
}

// Verifica preferência de movimento reduzido do usuário
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// as frases do mistério 

const phrases = [
    "O melhor lugar de Pinheiros não está no mapa.",
    "Você passa por perto todos os dias.",
    "Sem filas. Sem fotos. Sem reservas.",
    "Apenas para quem sabe olhar.",
    "DIVE."
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentPhrase = phrases[phraseIndex];

    // Controle do cursor (para ele parar de piscar enquanto digita)
    if (!isDeleting && charIndex < currentPhrase.length) {
        cursorElement.style.animation = 'none'; //para de piscar
        cursorElement.style.opacity = '1';  //garante que o cursor esteja visível
    } else {
        // Respeita preferência de movimento reduzido
        cursorElement.style.animation = prefersReducedMotion ? 'none' : 'piscar 1s infinite';
        cursorElement.style.opacity = '1';
    }

    if (isDeleting) { // Apagando
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50; // Velocidade de apagar
    } else { // Digitando
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = Math.random() * (250 - 100) + 100; // Velocidade de digitar (100ms a 250ms)
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typeSpeed = 2500; // Pausa maior antes de apagar
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 1000; // Pausa antes de começar a digitar a próxima frase
    }

    setTimeout(type, typeSpeed);
}
// Inicia a animação
document.addEventListener('DOMContentLoaded', type);