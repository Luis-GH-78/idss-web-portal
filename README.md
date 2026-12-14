# Portal académico IDSSI

Sitio de demostración para explorar la carrera de Ingeniería en Desarrollo de Software y Sistemas Inteligentes. Reúne el plan de estudios, los perfiles docentes y la infraestructura en una navegación adaptable a móviles y escritorio.

## Recorrido

- **Aspirantes** permite probar la validación de un formulario. Es una demostración sin registro de solicitudes.
- **Plan de estudios** organiza las asignaturas por semestre.
- **Infraestructura y docentes** permiten cambiar de sección y consultar perfiles.
- **Vida universitaria y contacto** reúnen actividades e información institucional.

## Desarrollo local

Usa Node.js 22.12 o posterior y npm. La compilación se verificó con Node.js 24.

```sh
npm ci
npm run dev
```

Abre [localhost:8765](http://127.0.0.1:8765). Para comprobar la versión de producción ejecuta `npm run build` y después `npm run preview`.

## Estructura

El archivo [vite.config.js](vite.config.js) define siete entradas HTML. [interfaz.js](js/interfaz.js) integra Bootstrap 5.3.8 y gestiona la navegación con teclado. Los estilos propios están en [CSS](CSS/) y las imágenes en [public/img](public/img/). El directorio generado `dist` se excluye del control de versiones.

Proyecto académico de portafolio. Para trámites y convocatorias consulta los canales oficiales de la universidad.
