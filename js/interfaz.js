import 'bootstrap/dist/css/bootstrap.min.css';
import '../CSS/estilos.css';
import { Collapse } from 'bootstrap';
// Bootstrap controla navbar, carrusel y perfiles. Este archivo sincroniza los selectores informativos.
document.querySelectorAll('.semestres, .infra-botones').forEach(grupo => {
    grupo.addEventListener('click', evento => {
        const boton = evento.target.closest('button');
        if (!boton || !grupo.contains(boton)) return;
        grupo.querySelectorAll('button').forEach(item => {
            const seleccionado = item === boton;
            item.classList.toggle('active', seleccionado);
            item.setAttribute('aria-pressed', String(seleccionado));
        });
        const panel = grupo.nextElementSibling;
        const imagen = panel?.querySelector('img');
        const titulo = panel?.querySelector('h2');
        if (imagen && titulo) imagen.alt = titulo.textContent.trim();
    });
});

// Cerrar el menú móvil con Escape y devolver el foco a su botón.
const menuPrincipal = document.getElementById('menuPrincipal');
menuPrincipal?.addEventListener('keydown', evento => {
    if (evento.key !== 'Escape') return;
    Collapse.getOrCreateInstance(menuPrincipal, {toggle: false}).hide();
    document.querySelector('[aria-controls="menuPrincipal"]').focus();
});
