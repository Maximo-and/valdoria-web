// 1. LÓGICA PARA CAMBIAR DE SECCIÓN (SPA)
function mostrarSeccion(id) {
    // Ocultar todas las secciones
    const secciones = document.querySelectorAll('.seccion');
    secciones.forEach(sec => sec.classList.remove('active'));

    // Mostrar la sección seleccionada
    const seccionActiva = document.getElementById(id);
    if (seccionActiva) {
        seccionActiva.classList.add('active');
    }

    // Actualizar el estado del menú
    const enlaces = document.querySelectorAll('nav a');
    enlaces.forEach(enlace => enlace.classList.remove('active'));
    
    // Marcar el enlace clickeado como activo
    const enlaceActivo = Array.from(enlaces).find(a => a.getAttribute('onclick') === `mostrarSeccion('${id}')`);
    if (enlaceActivo) enlaceActivo.classList.add('active');

    // Cerrar el menú en celular al hacer clic
    document.getElementById('nav-list').classList.remove('show');
    
    // Scroll al principio de la página
    window.scrollTo(0, 0);
}

// 2. LÓGICA DEL MENÚ HAMBURGUESA (CELULAR)
document.getElementById('mobile-menu').addEventListener('click', () => {
    document.getElementById('nav-list').classList.toggle('show');
});

// 3. LÓGICA DEL CONVERSOR DE MONEDA
// Definimos una tasa de cambio ficticia: 1 USD = 850 Coronas Valdorianas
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
        // Dólares a Coronas
        resultado = monto * TASA_CAMBIO;
        texto = `${monto} USD = <br> ${resultado.toLocaleString('es-AR')} Coronas Valdorianas`;
    } else {
        // Coronas a Dólares
        resultado = monto / TASA_CAMBIO;
        texto = `${monto} Coronas = <br> ${resultado.toFixed(2)} USD (Dólares)`;
    }

    resultadoDiv.innerHTML = texto;
    resultadoDiv.style.backgroundColor = "var(--verde)";
}
