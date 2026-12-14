function registrarAspirante() {
    const formulario = document.getElementById("formAspirante");
    const resultado = document.getElementById("resultado");
    resultado.textContent = "";

    // Validar antes de mostrar el resultado; no enviar ni persistir datos.
    if (!formulario.reportValidity()) return;
    const campos = formulario.querySelectorAll("input");
    if (Array.from(campos).some(campo => campo.value.trim() === "")) {
        resultado.textContent = "Complete todos los campos con datos de prueba.";
        return;
    }

    resultado.textContent = "Demostración completada. No se ha enviado ni guardado una solicitud y no se ha asignado un folio de admisión.";
}

// Compatibilidad con los controles HTML existentes.
window.registrarAspirante = registrarAspirante;
