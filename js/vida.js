function mostrarEvento(numero) {

    let titulo = document.getElementById("evento-titulo");
    let texto = document.getElementById("evento-texto");
    let imagen = document.getElementById("evento-imagen");

    switch (numero) {

        case 1:
            titulo.textContent = "Jornadas Académicas IDSSI";

            texto.textContent =
                "Las jornadas académicas permiten el intercambio de conocimientos entre estudiantes, docentes e invitados externos mediante conferencias, presentaciones de proyectos y actividades de formación profesional.";

            imagen.src = "../img/jornada.jpg";
            break;


        case 2:
            titulo.textContent = "Concursos Tecnológicos";

            texto.textContent =
                "Los estudiantes participan en concursos de programación, robótica e innovación tecnológica, fortaleciendo sus habilidades y competencias profesionales.";

            imagen.src = "../img/concurso.jpg";
            break;


        case 3:
            titulo.textContent = "Conferencias Especializadas";

            texto.textContent =
                "Expertos y profesionales del sector tecnológico comparten experiencias y conocimientos a través de conferencias especializadas.";

            imagen.src = "../img/conferencia.jpg";
            break;


        case 4:
            titulo.textContent = "Talleres Prácticos";

            texto.textContent =
                "Se desarrollan talleres enfocados en programación, inteligencia artificial, desarrollo web y otras áreas de interés para los estudiantes.";

            imagen.src = "../img/taller.jpg";
            break;


        case 5:
            titulo.textContent = "Logros Estudiantiles";

            texto.textContent =
                "Los estudiantes de IDSSI destacan por sus proyectos, participación en eventos académicos y reconocimientos obtenidos a nivel regional y nacional.";

            imagen.src = "../img/logros.jpg";
            break;
    }
}
// Compatibilidad con los controles HTML existentes.
window.mostrarEvento = mostrarEvento;
