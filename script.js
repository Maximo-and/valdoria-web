// 1. LÓGICA PARA CAMBIAR DE SECCIÓN (SPA)
function mostrarSeccion(id) {
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(sec => sec.classList.remove('active'));

    const seccionActiva = document.getElementById(id);
    if (seccionActiva) {
        seccionActiva.classList.add('active');
    }

    const enlaces = document.querySelectorAll('nav a');
    enlaces.forEach(enlace => enlace.classList.remove('active'));
    
    const enlaceActivo = Array.from(enlaces).find(a => a.getAttribute('onclick') === `mostrarSeccion('${id}')`);
    if (enlaceActivo) enlaceActivo.classList.add('active');

    document.getElementById('nav-list').classList.remove('show');
    window.scrollTo(0, 0);

    // Reiniciar las animaciones de scroll para la nueva sección
    setTimeout(animarScroll, 50);
}

// 2. LÓGICA DEL MENÚ HAMBURGUESA (CELULAR)
document.getElementById('mobile-menu').addEventListener('click', () => {
    document.getElementById('nav-list').classList.toggle('show');
});

// 3. LÓGICA DEL CONVERSOR DE MONEDA
// Tasa de cambio ficticia: 1 USD = 850 Coronas Valdorianas (El dólar está caro)
const TASA_CAMBIO = 850; 

function convertirMoneda() {
    const monto = parseFloat(document.getElementById('monto').value);
    const tipo = document.getElementById('moneda').value;
    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(monto) || monto <= 0) {
        resultadoDiv.innerHTML = "Por favor, ingresá un monto válido.";
        resultadoDiv.style.backgroundColor = "#cc0000";
        return;
    }

    let resultado = 0;
    let texto = "";

    if (tipo === 'usd') {
        resultado = monto * TASA_CAMBIO;
        texto = `${monto} USD = <br> ${resultado.toLocaleString('es-AR')} Coronas Valdorianas`;
    } else {
        resultado = monto / TASA_CAMBIO;
        texto = `${monto} Coronas = <br> ${resultado.toFixed(2)} USD (Dólares)`;
    }

    resultadoDiv.innerHTML = texto;
    resultadoDiv.style.backgroundColor = ""; // Vuelve al verde original del CSS
}

// 4. LÓGICA PARA ANIMACIONES AL HACER SCROLL
function animarScroll() {
    // Buscamos todos los elementos que tengan la clase 'fade-scroll'
    const elementos = document.querySelectorAll('.fade-scroll');
    
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Se activa cuando el 10% del elemento es visible en pantalla
    });

    elementos.forEach(elemento => {
        elemento.classList.remove('visible'); // Resetea la animación
        observador.observe(elemento);
    });
}

// Ejecutar al cargar la página por primera vez
document.addEventListener('DOMContentLoaded', animarScroll);