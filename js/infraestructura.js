function mostrarInfra(numero){


let titulo = document.getElementById("infra-titulo");

let texto = document.getElementById("infra-texto");

let imagen = document.getElementById("infra-imagen");



if(numero==1){


titulo.innerHTML="Laboratorio de Desarrollo";


texto.innerHTML=
"Espacio para practicas de programacion, desarrollo de software y proyectos.";


imagen.src="../img/Laboratorios.jpg";


}



if(numero==2){


titulo.innerHTML="Sala de Computo";


texto.innerHTML=
"Area equipada con computadoras para actividades academicas.";


imagen.src="../img/laboratorioIA.jpeg";


}



if(numero==3){


titulo.innerHTML="Software";


texto.innerHTML=
"Herramientas utilizadas para programacion y desarrollo tecnologico.";


imagen.src="../img/software.jpeg";


}



if(numero==4){


titulo.innerHTML="Equipamiento";


texto.innerHTML=
"Recursos tecnologicos disponibles para estudiantes.";


imagen.src="../img/Robot.jpeg";


}



if(numero==5){


titulo.innerHTML="Recursos";


texto.innerHTML=
"Servicios y herramientas de apoyo para la carrera.";


imagen.src="../img/herramientas.jpeg";


}


}
// Compatibilidad con los controles HTML existentes.
window.mostrarInfra = mostrarInfra;
