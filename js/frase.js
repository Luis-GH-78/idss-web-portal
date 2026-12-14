const preguntas = [

{
    pregunta: "¿Cuándo se publica la convocatoria de ingreso?",

    respuesta: "La convocatoria se publica cada año a través de los medios oficiales de la Universidad de la Sierra Juárez."
},

{
    pregunta: "¿Existen becas para los estudiantes?",

    respuesta: "Sí. Los estudiantes pueden acceder a diferentes programas de apoyo y becas según las convocatorias."
},

{
    pregunta: "¿La carrera participa en Jóvenes Construyendo el Futuro?",

    respuesta: "Los alumnos y egresados pueden consultar la disponibilidad del programa a través de las convocatorias oficiales."
},

{
    pregunta: "¿Se acepta la Tarjeta Joven?",

    respuesta: "Los estudiantes pueden acceder a beneficios y descuentos ofrecidos por programas gubernamentales."
},

{
    pregunta: "¿Existe apoyo alimentario o comedor INPI?",

    respuesta: "La universidad cuenta con programas de apoyo para estudiantes, sujetos a disponibilidad y lineamientos institucionales."
},

{
    pregunta: "¿La modalidad es presencial o virtual?",

    respuesta: "La Ingeniería en Desarrollo de Software y Sistemas Inteligentes se imparte principalmente en modalidad presencial."
},

{
    pregunta: "¿Cuántos semestres dura la carrera?",

    respuesta: "El plan de estudios está organizado en ocho semestres."
},

{
    pregunta: "¿Dónde se ubica la universidad?",

    respuesta: "La carrera se ofrece en la Universidad de la Sierra Juárez, ubicada en Ixtlán de Juárez, Oaxaca."
}

];

function mostrarPregunta(){

    const random = Math.floor(Math.random() * preguntas.length);

    document.getElementById("pregunta").textContent =
    preguntas[random].pregunta;

    document.getElementById("respuesta").textContent =
    preguntas[random].respuesta;
}

document.addEventListener("DOMContentLoaded", () => {

    mostrarPregunta();

    document
    .getElementById("btn-faq")
    .addEventListener("click", mostrarPregunta);

});