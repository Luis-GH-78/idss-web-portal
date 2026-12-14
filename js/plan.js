function mostrar(numero){


let titulo = document.getElementById("titulo");

let materias = document.getElementById("materias");



if(numero == 1){


titulo.innerHTML="Primer Semestre";


materias.innerHTML=
`
    <li>Programacion Estructurada</li>

    <li>Lógica Matematica</li>

    <li>Cálculo I</li>

    <li>Física I</li>

    <li>Metodología de la Investigación</li>

    <li>Administración</li>

    <li>Historial del Pensamiento Filosófico</li>
`;



}



if(numero == 2){


titulo.innerHTML="Segundo Semestre";


materias.innerHTML=
`
    <li>Estructura de Datos</li>

    <li>Fundamentos de Electrónica</li>

    <li>Interacción Humano Computadora</li>

    <li>Matemáticas Discretas</li>

    <li>Cálculo II</li>

    <li>Álgebra Lineal</li>

    <li>Teoría General de Sistemas</li>
`;



}



if(numero == 3){


titulo.innerHTML="Tercer Semestre";


materias.innerHTML=
`
    <li>Paradigmas de Programación I</li>

    <li>Electrónica Digital</li>

    <li>Base de Datos I</li>

    <li>Teoría de Autómatas</li>

    <li>Ecuaciones Diferenciales</li>

    <li>Probabilidad y Estadística</li>

    <li>Contabilidad y Finanzas</li>
`;



}



if(numero == 4){


titulo.innerHTML="Cuarto Semestre";


materias.innerHTML=
`
    <li>Paradigmas de Programación II</li>

    <li>Programación de Sistemas</li>

    <li>Diseño Web</li>

    <li>Arquitectura de Computadoras</li>

    <li>Base de Datos II</li>

    <li>Métodos Numéricos</li>

    <li>Gestión y Desarrollo Social</li>
`;



}

if(numero == 5){


titulo.innerHTML="Quinto Semestre";


materias.innerHTML=
`
    <li>Programación de Dispositivos Móviles</li>

    <li>Fundamentos de Sistemas Operativos</li>

    <li>Tecnologías Web I</li>

    <li>Redes I</li>

    <li>Ingeniería de Software I</li>

    <li>Fundamentos de IA</li>

    <li>Emprendimiento e Innovación</li>
`;

}
if(numero == 6){

titulo.innerHTML="Sexto Semestre";

materias.innerHTML=
`
    <li>Bases de Datos Avanzadas</li>

    <li>Sistemas Operativos de Red</li>

    <li>Tecnologías Web II</li>

    <li>Redes II</li>

    <li>Ingeniería de Software II</li>

    <li>Ciencia de Datos</li>

    <li>Liderazgo y Desarrollo Personal</li>
`;

}

if(numero == 7){

titulo.innerHTML="Séptimo Semestre";

materias.innerHTML=
`
    <li>Calidad de Software</li>

    <li>Sistemas Distribuidos</li>

    <li>Redes Neuronales</li>

    <li>Algoritmos de Optimización</li>

    <li>Investigación de Operaciones</li>

    <li>Derecho y Legislación en Informática</li>

    <li>Liderazgo y Equipos de Alto Desempeño</li>
`;

}

if(numero == 8){

titulo.innerHTML="Octavo Semestre";

materias.innerHTML=
`
    <li>Proyectos de Tecnologías de la Información</li>

    <li>Ciberseguridad</li>

    <li>Modelos Predictivos</li>

    <li>Seminario de Tesis</li>

    <li>Optativa I</li>

    <li>Optativa II</li>
`;

}

if(numero == 9){

titulo.innerHTML="Noveno Semestre";

materias.innerHTML=
`
    <li>Estancia Profesional</li>

    <li>Seminario de Titulación</li>
`;

}

if(numero == 10){

titulo.innerHTML="Optativas";

materias.innerHTML=
`
    <li>Procesamiento del Lenguaje Natural</li>

    <li>Programación de Robots Móviles</li>

    <li>Reconocimiento de Patrones</li>

    <li>Visión por Computadora y Realidad Aumentada</li>

    <li>Aplicaciones de Inteligencia Artificial en Sistemas Embebidos</li>
`;

}

}
// Compatibilidad con los controles HTML existentes.
window.mostrar = mostrar;
